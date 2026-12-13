import { __ } from "@wordpress/i18n";

import Button from "../../../../../bpl-tools/Components/Button/Button";
import "../../../../../bpl-tools/ProControls/AdvertiseCard/style.scss";

// The Pro card at the bottom of the block settings. It names only what StreamCast Pro adds.
const ProCard = () => (
  <div className="bPlAdvertiseCard getPro">
    <h4>{__("StreamCast Pro", "streamcast")}</h4>
    <p>{__("Pro adds more Ultimate player themes, background images, custom artwork, per-element colours, typography, player position and autoplay.", "streamcast")}</p>

    <Button variant="primary" href={window.streamcastData?.pricingUrl || "edit.php?post_type=streamcast&page=streamcast#/pricing"} target="_blank" rel="noopener noreferrer">
      {__("See Pro plans", "streamcast")}
    </Button>
  </div>
);

export default ProCard;
