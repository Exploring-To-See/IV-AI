# Wan2GP on Ishan's Windows PC

Vetted 25 Oct 2026 at commit `2c67e50c8ed2c7074b4060bf6d6372af593a55ec` (v18.21). The repo was read, not run (IV-AI rule: never run a third-party repo's scripts while vetting). Follow its own `docs/INSTALLATION.md` if anything below disagrees; it changes often.

## 1. Check the GPU first
PowerShell:
```powershell
nvidia-smi --query-gpu=name,memory.total --format=csv
```
- NVIDIA RTX 20XX to 50XX: go on (Python 3.11.14 path).
- NVIDIA GTX 10XX: works, slower (Python 3.10.9 path).
- AMD RDNA 2 to 4: see the AMD section of `docs/INSTALLATION.md`.
- Under 6 GB VRAM, or no dedicated GPU: stop. Use path 2 (HyperFrames) only, or ask before any paid cloud GPU.

## 2. Install (manual route from the repo's guide)
Install Miniconda first, then in "Anaconda PowerShell Prompt":
```powershell
cd $HOME
git clone https://github.com/deepbeepmeep/Wan2GP.git
cd Wan2GP
git checkout 2c67e50c8ed2c7074b4060bf6d6372af593a55ec
conda create -n wan2gp python=3.11.14 -y
conda activate wan2gp
```
Then run the PyTorch and `pip install -r requirements.txt` lines that `docs/INSTALLATION.md` gives for your card (they pin the CUDA build; copy them from there, not from here).

## 3. Start it
```powershell
conda activate wan2gp
cd $HOME/Wan2GP
python wgp.py
```
It opens a local web page. Models download on first use (several GB each; a few minutes to hours on Indian broadband).

## 4. Make a Botu scene
1. Pick an image-to-video model that fits your VRAM (start with a low-VRAM LTX-2.5 or Wan 2.2 option the UI marks as such).
2. Start image: a Botu pose PNG from `productions/chai-pe-ai/brand/botu/` (keeps the mascot on-model; text-only prompts redraw him differently every time).
3. Paste a prompt from `botu-episodes-week1.md`, 9:16, 6 to 8 s.
4. Add all five to the queue, **Save Queue**, and run overnight: `python wgp.py --process botu_week1.zip`.
5. Drop the clips into `productions/chai-pe-ai/footage/wan2gp/` (git-ignored; tell Claude Code the filenames) and the reels pick them up as intro and outro.

Licence: credit "Made with WanGP" in the description of anything you sell or license directly (WanGP Community License 2.0).
