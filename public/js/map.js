mapboxgl.accessToken = mapToken;

// Ensure coordinates are valid: must be [lng, lat]
const defaultCoordinates = [77.209, 28.6139];
const validCoordinates = Array.isArray(coordinates) && coordinates.length === 2
    ? coordinates
    : defaultCoordinates;

console.log("Using coordinates:", validCoordinates);

// Initialize Mapbox map
const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: validCoordinates,
    zoom: 7
});

// Add a marker with popup
new mapboxgl.Marker({ color: "red" })
    .setLngLat(validCoordinates)
    .setPopup( // <-- FIXED HERE
        new mapboxgl.Popup({ offset: 25 })
            .setHTML("<p>Exact location provided after Booking</p>")
            .setMaxWidth("300px")
    )
    .addTo(map);
