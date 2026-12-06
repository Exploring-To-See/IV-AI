/**
 * Approximate centre points (lat, lng) for each city and nightlife area, used to place
 * sample nights on the Lab map. Real venues carry their own geo from the backend.
 */
export const CITY_GEO: Record<string, [number, number]> = {
  mumbai: [19.076, 72.8777], "delhi-ncr": [28.6139, 77.209], bengaluru: [12.9716, 77.5946], goa: [15.4909, 73.8278],
  pune: [18.5204, 73.8567], hyderabad: [17.385, 78.4867], kolkata: [22.5726, 88.3639], chennai: [13.0827, 80.2707],
};

export const AREA_GEO: Record<string, [number, number]> = {
  Bandra: [19.0596, 72.8295], "Lower Parel": [18.9986, 72.8302], Andheri: [19.1136, 72.8697], Khar: [19.0711, 72.8362], Colaba: [18.9067, 72.8147], Worli: [19.0176, 72.8172],
  "Hauz Khas": [28.5494, 77.2001], Aerocity: [28.5503, 77.1209], "Connaught Place": [28.6315, 77.2167], Gurugram: [28.4595, 77.0266], Mehrauli: [28.5245, 77.1855],
  Indiranagar: [12.9784, 77.6408], Koramangala: [12.9352, 77.6245], "MG Road": [12.9756, 77.6066], Whitefield: [12.9698, 77.75], "HSR Layout": [12.9116, 77.6389],
  Vagator: [15.5975, 73.7444], Anjuna: [15.5733, 73.7407], Assagao: [15.5939, 73.7645], Morjim: [15.6286, 73.7253], Panjim: [15.4989, 73.8278],
  "Koregaon Park": [18.5362, 73.8939], Baner: [18.559, 73.7868], "Viman Nagar": [18.5679, 73.9143], "Kalyani Nagar": [18.5463, 73.9033],
  "Jubilee Hills": [17.4326, 78.4071], "Banjara Hills": [17.4156, 78.4347], Gachibowli: [17.4401, 78.3489], "Hitec City": [17.4435, 78.3772],
  "Park Street": [22.5535, 88.3522], "Salt Lake": [22.5867, 88.4171], "New Town": [22.5958, 88.4795], Ballygunge: [22.5276, 88.3657],
  ECR: [12.8995, 80.2512], Nungambakkam: [13.0569, 80.2425], Alwarpet: [13.0339, 80.2547], OMR: [12.9007, 80.2279],
};
