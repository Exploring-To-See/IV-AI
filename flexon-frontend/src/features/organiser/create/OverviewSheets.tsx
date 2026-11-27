/** The Overview's sheets: confirm a step, edit the set-up (ORG-024), photos (ORG-062), postpone and cancel (ORG-076). */
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';

import { ApiFailure, useApiMutation, type OutputOf } from '@/api/hooks';
import { oc } from '@/copy/organiser-create';
import { Button, DateField, Field, Seg, Select, Sheet, Text } from '@/ui';

import { Note } from './parts';
import { PhotosEditor } from './PhotosEditor';

type TournamentView = OutputOf<'tournaments', 'get'>;
const failText = (e: unknown) => (e instanceof ApiFailure ? e.message : oc.states.error);

export function ConfirmSheet({
  visible,
  title,
  body,
  action,
  danger = false,
  busy,
  error,
  children,
  onClose,
  onConfirm,
  testID,
}: {
  visible: boolean;
  title: string;
  body: string;
  action: string;
  danger?: boolean;
  busy: boolean;
  error: string | null;
  children?: ReactNode;
  onClose: () => void;
  onConfirm: () => void;
  testID: string;
}) {
  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title={title}
      variant="dialog"
      testID={testID}
      footer={
        <View className="flex-row gap-2.5">
          <View className="flex-1">
            <Button label={oc.overview.cancel} variant="secondary" fullWidth onPress={onClose} />
          </View>
          <View className="flex-1">
            <Button
              testID={`${testID}-confirm`}
              label={action}
              variant={danger ? 'danger' : 'primary'}
              fullWidth
              loading={busy}
              onPress={onConfirm}
            />
          </View>
        </View>
      }
    >
      <Text variant="body">{body}</Text>
      {children}
      <Note testID={`${testID}-error`} text={error} tone="live" />
    </Sheet>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <View className="gap-4 md:flex-row">{children}</View>;
}
function Cell({ children }: { children: ReactNode }) {
  return <View className="md:flex-1">{children}</View>;
}

function SetupForm({ t, onDone }: { t: TournamentView; onDone: (message: string) => void }) {
  const update = useApiMutation('tournaments', 'update');
  const [name, setName] = useState(t.name);
  const [venue, setVenue] = useState(t.venue.name);
  const [startsOn, setStartsOn] = useState(t.startsOn);
  const [endsOn, setEndsOn] = useState(t.endsOn);
  const [courts, setCourts] = useState(String(t.courtCount));
  const [format, setFormat] = useState(t.format);
  const [errors, setErrors] = useState<{
    name?: string;
    venue?: string;
    endsOn?: string;
    api?: string;
  }>({});
  const drawLocked = t.categories.some((c) => c.hasDraw);
  const scheduleLocked = t.schedulePublishedAt !== null;
  const league = t.type === 'league';
  const f = oc.format;

  const save = async () => {
    const next = {
      name: name.trim() ? undefined : oc.errors.name,
      venue: venue.trim() ? undefined : oc.errors.venue,
      endsOn: endsOn < startsOn ? oc.errors.endBeforeStart : undefined,
    };
    setErrors(next);
    if (next.name || next.venue || next.endsOn) return;
    const patch: Record<string, unknown> = {};
    if (name.trim() !== t.name) patch.name = name.trim();
    if (venue.trim() !== t.venue.name) patch.venueName = venue.trim();
    if (!scheduleLocked && startsOn !== t.startsOn) patch.startsOn = startsOn;
    if (!scheduleLocked && endsOn !== t.endsOn) patch.endsOn = endsOn;
    if (!scheduleLocked && Number(courts) !== t.courtCount) patch.courtCount = Number(courts);
    if (JSON.stringify(format) !== JSON.stringify(t.format)) patch.format = format;
    if (Object.keys(patch).length === 0) return onDone(oc.edit.saved);
    try {
      await update.mutateAsync({ tournamentId: t.id, patch });
      onDone(oc.edit.saved);
    } catch (e) {
      setErrors({ api: failText(e) });
    }
  };

  return (
    <View className="gap-4" testID="setup-form">
      <Field
        testID="setup-name"
        label={oc.details.name}
        value={name}
        onChangeText={setName}
        error={errors.name}
        maxLength={80}
      />
      <Field
        testID="setup-venue"
        label={oc.details.venue}
        value={venue}
        onChangeText={setVenue}
        error={errors.venue}
        maxLength={120}
      />
      <Row>
        <Cell>
          {scheduleLocked ? (
            <Text variant="body">{`${oc.details.starts}: ${t.startsOn}`}</Text>
          ) : (
            <DateField
              testID="setup-starts"
              label={oc.details.starts}
              value={startsOn}
              onChange={setStartsOn}
            />
          )}
        </Cell>
        <Cell>
          {scheduleLocked ? (
            <Text variant="body">{`${oc.details.ends}: ${t.endsOn}`}</Text>
          ) : (
            <DateField
              testID="setup-ends"
              label={oc.details.ends}
              value={endsOn}
              onChange={setEndsOn}
              error={errors.endsOn}
            />
          )}
        </Cell>
      </Row>
      {scheduleLocked ? (
        <Note testID="setup-schedule-locked" text={oc.edit.lockedSchedule} />
      ) : (
        <Select
          testID="setup-courts"
          label={oc.details.courts}
          value={courts}
          onChange={setCourts}
          options={Array.from({ length: 12 }, (_, i) => ({
            value: String(i + 1),
            label: oc.details.courtsOption(i + 1),
          }))}
        />
      )}
      {drawLocked ? (
        <Note testID="setup-draw-locked" text={oc.edit.lockedDraw} />
      ) : (
        <View className="gap-4">
          <View className="gap-1.5">
            <Text variant="label-strong" className="text-[13px]">
              {f.stage}
            </Text>
            <Seg
              testID="setup-stage"
              accessibilityLabel={f.stage}
              value={format.stage}
              onChange={(stage) => setFormat({ ...format, stage })}
              options={(league
                ? (['rr', 'rr_playoffs'] as const)
                : (['rr', 'ko', 'groups'] as const)
              ).map((s) => ({ value: s, label: f.stages[s] }))}
            />
          </View>
          {format.stage === 'groups' && !league ? (
            <Row>
              <Cell>
                <Select
                  testID="setup-groups"
                  label={f.groups}
                  value={String(format.groupCount)}
                  onChange={(v) => setFormat({ ...format, groupCount: Number(v) as 1 | 2 | 4 })}
                  options={['1', '2', '4'].map((v) => ({ value: v, label: v }))}
                />
              </Cell>
              <Cell>
                <Select
                  testID="setup-top"
                  label={f.qualifiers}
                  value={String(format.qualifiersPerGroup)}
                  onChange={(v) => setFormat({ ...format, qualifiersPerGroup: Number(v) as 1 | 2 })}
                  options={['1', '2'].map((v) => ({ value: v, label: v }))}
                />
              </Cell>
            </Row>
          ) : null}
        </View>
      )}
      <Row>
        <Cell>
          <Select
            testID="setup-points"
            label={f.pointsPerWin}
            value={String(format.pointsPerWin)}
            onChange={(v) => setFormat({ ...format, pointsPerWin: Number(v) })}
            options={['1', '2', '3'].map((v) => ({ value: v, label: f.points(Number(v)) }))}
          />
        </Cell>
        <Cell>
          {scheduleLocked ? null : (
            <Select
              testID="setup-length"
              label={f.matchLength}
              value={String(format.matchMinutes)}
              onChange={(v) => setFormat({ ...format, matchMinutes: Number(v) })}
              options={['20', '30', '40'].map((v) => ({ value: v, label: f.minutes(Number(v)) }))}
            />
          )}
        </Cell>
      </Row>
      {scheduleLocked ? <Note text={oc.edit.scoringLocked} /> : null}
      <Note testID="setup-error" text={errors.api ?? null} tone="live" />
      <Button
        testID="setup-save"
        label={oc.edit.save}
        fullWidth
        loading={update.isPending}
        onPress={() => void save()}
      />
    </View>
  );
}

export function SetupSheet({
  t,
  visible,
  onClose,
  onDone,
}: {
  t: TournamentView;
  visible: boolean;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  return (
    <Sheet visible={visible} onClose={onClose} title={oc.edit.title} testID="setup-sheet">
      {visible ? <SetupForm t={t} onDone={onDone} /> : null}
    </Sheet>
  );
}

export function PhotosSheet({
  t,
  visible,
  onClose,
}: {
  t: TournamentView;
  visible: boolean;
  onClose: () => void;
}) {
  const update = useApiMutation('tournaments', 'update');
  const [error, setError] = useState<string | null>(null);
  const known = [...(t.coverPhoto ? [t.coverPhoto] : []), ...t.gallery];
  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title={oc.photos.editTitle}
      testID="photos-sheet"
      footer={<Button label={oc.photos.done} fullWidth onPress={onClose} />}
    >
      {visible ? (
        <View>
          <PhotosEditor
            testID="edit-photos"
            ownerId={t.id}
            matchDay={t.status === 'completed'}
            value={{
              coverPhotoId: t.coverPhoto?.id ?? null,
              galleryIds: t.gallery.map((m) => m.id),
            }}
            known={known}
            onChange={async (next) => {
              setError(null);
              try {
                await update.mutateAsync({ tournamentId: t.id, patch: next });
                return true;
              } catch (e) {
                setError(failText(e));
                return false;
              }
            }}
          />
          <Note text={error} tone="live" />
        </View>
      ) : null}
    </Sheet>
  );
}

function PostponeForm({ t, onDone }: { t: TournamentView; onDone: (message: string) => void }) {
  const update = useApiMutation('tournaments', 'update');
  const [startsOn, setStartsOn] = useState(t.startsOn);
  const [endsOn, setEndsOn] = useState(t.endsOn);
  const [error, setError] = useState<string | null>(null);
  const save = async () => {
    if (endsOn < startsOn) return setError(oc.errors.endBeforeStart);
    try {
      await update.mutateAsync({ tournamentId: t.id, patch: { startsOn, endsOn } });
      onDone(oc.postpone.done);
    } catch (e) {
      setError(failText(e));
    }
  };
  return (
    <View className="gap-4" testID="postpone-form">
      <Text variant="body">{oc.postpone.intro}</Text>
      <Row>
        <Cell>
          <DateField
            testID="postpone-starts"
            label={oc.postpone.starts}
            value={startsOn}
            onChange={setStartsOn}
          />
        </Cell>
        <Cell>
          <DateField
            testID="postpone-ends"
            label={oc.postpone.ends}
            value={endsOn}
            onChange={setEndsOn}
          />
        </Cell>
      </Row>
      <Text variant="meta" tone="muted">
        {oc.postpone.alertGap}
      </Text>
      <Note testID="postpone-error" text={error} tone="live" />
      <Button
        testID="postpone-save"
        label={oc.postpone.confirm}
        fullWidth
        loading={update.isPending}
        onPress={() => void save()}
      />
    </View>
  );
}

export function PostponeSheet({
  t,
  visible,
  onClose,
  onDone,
}: {
  t: TournamentView;
  visible: boolean;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title={oc.postpone.title}
      variant="dialog"
      testID="postpone-sheet"
    >
      {visible ? <PostponeForm t={t} onDone={onDone} /> : null}
    </Sheet>
  );
}

export function CancelSheet({
  t,
  visible,
  onClose,
  onDone,
}: {
  t: TournamentView;
  visible: boolean;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const cancel = useApiMutation('tournaments', 'cancel');
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);
  const confirm = async () => {
    if (reason.trim().length < 3) return setError(oc.cancel.reasonError);
    try {
      await cancel.mutateAsync({ tournamentId: t.id, reason: reason.trim() });
      onDone(oc.cancel.done);
    } catch (e) {
      setError(failText(e));
    }
  };
  return (
    <ConfirmSheet
      visible={visible}
      testID="cancel-sheet"
      title={oc.cancel.title}
      body={oc.cancel.intro}
      action={oc.cancel.confirm}
      danger
      busy={cancel.isPending}
      error={null}
      onClose={onClose}
      onConfirm={() => void confirm()}
    >
      <View className="mt-4">
        <Field
          testID="cancel-reason"
          label={oc.cancel.reason}
          value={reason}
          onChangeText={setReason}
          error={error ?? undefined}
          maxLength={200}
        />
      </View>
    </ConfirmSheet>
  );
}
