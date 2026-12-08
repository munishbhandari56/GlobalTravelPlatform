# Starting location map

The journey planner uses Leaflet for the interactive map. Leaflet is open source and is loaded only when the visitor opens the map. The default tile layer is the standard OpenStreetMap tile service, with visible attribution. Its public tile service has a usage policy and no service-level guarantee; it is not unlimited hosting. Configure a tile provider appropriate to the site's traffic and that provider's terms before scaling use.

## Optional place search and address lookup

The map itself works without a geocoder: visitors can choose one of the suggested cities or pin a place manually. Search for other places and reverse address lookup need a server-side Nominatim-compatible geocoder with `/search` and `/reverse` endpoints. No third-party geocoder is selected by default.

Set these server environment variables:

- `MAP_GEOCODING_URL`: provider base URL, for example `https://nominatim.openstreetmap.org` for its compatible public API.
- `MAP_GEOCODING_API_KEY`: optional provider key, sent only from the server as a Bearer token.

For a public Nominatim endpoint, follow its current policy, including its one-request-per-second limit, application identification, attribution, caching requirements and restrictions. This app submits a search only when the visitor presses Search and includes a best-effort one-request-per-second guard per server process. That guard is not distributed across serverless instances and does not replace provider-side quotas or production rate limiting. Public Nominatim has no SLA; select a hosted or self-managed provider for production traffic where its policy or availability requires it.

Set `NEXT_PUBLIC_MAP_TILE_URL` to a tile URL template (`{z}`, `{x}` and `{y}`) for a different tile provider. Tile URLs are visible to browsers, so do not put secrets in this variable. The public OpenStreetMap default is subject to its own policy and availability.

Geolocation is requested only after the visitor presses **Use my current location**. A selected map origin and its coordinates remain in browser state until the visitor submits the enquiry; accepted map-origin details are then stored in the nullable enquiry columns added by the map-origin migration.
