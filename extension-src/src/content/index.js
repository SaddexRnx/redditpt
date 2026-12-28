// One entry, so the parts always start in this order. Listed separately in the
// manifest they load side by side, and the extra tools could start before the
// toolkit they plug into and then stay missing until the next page load.
import "./legacy/shared.js";
import "./legacy/reddit-api.js";
import "./legacy/content.js";
import "./legacy/features-v2.js";
import "./legacy/features-v2-ext.js";
