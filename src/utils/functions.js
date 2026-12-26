import { __ } from "@wordpress/i18n";
import { produce } from "immer";
import Minimal from "../Components/Common/Players/Minimal";
import Standard from "../Components/Common/Players/Standard";
import Ultimate from "../Components/Common/Players/Ultimate";
import { skins } from "./options";
import EchoStream from "../Components/Common/Players/EchoStream";
import AuroraPlay from "../Components/Common/Players/AuroraPlay";
import Wooden from "../Components/Common/Players/Wooden";
import Advanced2 from "../Components/Common/Players/Advanced2";

export const renderPlayer = (
  playerType,
  attributes,
  id,
  fetchedStationName
) => {
  switch (playerType) {
    case "advanced":
      return (
        <Advanced2
          attributes={attributes}
          id={id}
          fetchedStationName={fetchedStationName}
        />
      );
    case "minimal":
      return (
        <Minimal
          attributes={attributes}
          id={id}
          fetchedStationName={fetchedStationName}
        />
      );
    case "standard":
      return (
        <Standard
          attributes={attributes}
          id={id}
          fetchedStationName={fetchedStationName}
        />
      );
    case "ultimate":
      return (
        <Ultimate
          attributes={attributes}
          id={id}
          fetchedStationName={fetchedStationName}
        />
      );
    case "echoStream":
      return (
        <EchoStream
          attributes={attributes}
          id={id}
          fetchedStationName={fetchedStationName}
        />
      );
    case "auroraPlay":
      return (
        <AuroraPlay
          attributes={attributes}
          id={id}
          fetchedStationName={fetchedStationName}
        />
      );
    case "wooden":
      return (
        <Wooden
          attributes={attributes}
          id={id}
          fetchedStationName={fetchedStationName}
        />
      );
    default:
      return <p>{__("Please select a player type in settings!", "streamcast")}</p>;
  }
};

export const skinSwitch = (skinName = "classic", attributes) =>
  produce(attributes, (draft) => {
    draft["radioPlayer"]["skin"]["name"] = skinName;
    if (skinName === "b_circle") {
      draft["radioStyles"]["playerWidth"] = "200px";
    }
    const skin = skins.find((s) => s.value === skinName);
    if (skin) {
      const match = skin.label.match(/\((\d+)x(\d+)\)/);
      if (match) {
        draft["radioPlayer"]["skin"]["width"] = parseInt(match[1], 10);
        draft["radioPlayer"]["skin"]["height"] = parseInt(match[2], 10);
      }
    }
  });

export const playerTypeSwitch = (playerType = "ultimate", attributes) =>
  produce(attributes, (draft) => {
    draft["radioPlayer"]["playerType"] = playerType;

    switch (playerType) {
      case "advanced":
        draft["radioStyles"]["backgroundColor"] = "#f09f8b";
        draft["radioPlayer"]["artWork"] = "";
        break;
      case "echoStream":
        draft["radioStyles"]["playerWidth"] = "450px";
        draft["radioStyles"]["contentColor"] = "#fff";
        break;
      case "auroraPlay":
        draft["radioStyles"]["backgroundColor"] = "black";
        draft["radioStyles"]["playerWidth"] = "100%";
        draft["radioPlayer"]["artWork"] = {};
        draft["radioStyles"]["contentColor"] = "#fff";
        draft["radioPlayer"]["welcomeMessage"] = "106.2";
        break;
      case "ultimate":
        draft["radioStyles"]["playerWidth"] = "100%";
        break;
      case "wooden":
        draft["radioStyles"]["backgroundColor"] = "#693328";
        break;
    }
  });
