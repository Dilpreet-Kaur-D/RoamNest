// Leaflet expects:
// [latitude, longitude]
// while GeoJSON gives:
// [longitude, latitude]
var map = L.map('map').setView( [listing.geometry.coordinates[1], listing.geometry.coordinates[0]], 14);
// map.setView([lat, lng], zoom, options); -to change the map's geographical center and zoom level in one go
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
console.log(listing.geometry.coordinates)
var marker = L.marker( [listing.geometry.coordinates[1], listing.geometry.coordinates[0]],).addTo(map).bindPopup(`<h5>${listing.location}</h5><p>Exact location provided after booking</p>`)
    .openPopup();
var circle = L.circle( [listing.geometry.coordinates[1], listing.geometry.coordinates[0]],{
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 500
}).addTo(map);

