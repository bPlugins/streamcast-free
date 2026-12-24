import { getTypoCSS, isValidCSS } from "../../../../bpl-tools/utils/getCSS";
import { safeColor, safeWidth } from "../../utils/safeCss";
import radioBg from "../../../public/images/ultimate-poster.png";

// Text styles of the free players. The text colours, typography, hover colours, position, background images
// and custom colours of the Ultimate player are StreamCast Pro settings: the free player always uses these
// defaults (the same as in block.json), and Pro renders the saved values itself.
const FREE_TEXT = {
  stationName: { color: "#fff", bgColor: "#50241b", typo: { fontSize: { desktop: 18 }, fontFamily: "Default" } },
  artistFmName: { color: "#fff", typo: { fontSize: { desktop: 15 }, fontFamily: "Default" } },
  timeStamp: { color: "#fff", bgColor: "#50241b", typo: { fontSize: { desktop: 18 }, fontFamily: "Default" } },
};

const Style = ({ attributes, id }) => {
  const { radioPlayer = {}, radioStyles = {} } = attributes;
  const { playerType } = radioPlayer;
  const {
    playerWidth = "100%",
    backgroundColor = "#f09f8b",
    echoStream = {},
  } = radioStyles;
  const { stationName, artistFmName, timeStamp } = FREE_TEXT;
  // Saved style values go into a style sheet, so only a real colour or width is used (the same checks run in
  // PHP when the block is rendered).
  const background = safeColor(backgroundColor, "#f09f8b");
  const contentColor = safeColor(radioStyles?.contentColor, "#fff");
  const width = safeWidth(playerWidth, "100%");
  const playerPosition = "center";
  const playBtnColor = "red";

  if (
    ![
      "ultimate",
      "advanced",
      "minimal",
      "standard",
      "echoStream",
      "auroraPlay",
      "wooden",
    ].includes(playerType)
  )
    return null;

  if (typeof id !== "string" || !/^[A-Za-z][\w-]*$/.test(id)) return null;
  const mainPlayer = `#${typeof CSS !== "undefined" && CSS.escape ? CSS.escape(id) : id}`;
  const minimalPlayer = `${mainPlayer} .minimal`;
  const minimalContainer = `${mainPlayer} .minimalContainer`;
  const advancedPlayer = `${mainPlayer} .advanced-player`;
  const ultimatePlayer = `${mainPlayer} .ultimate-container`;
  const bCirclePlayer = `${mainPlayer} .streamcast_custom_circle`;
  const echoStreamPlayer = `${mainPlayer} .echoStream`;
  const woodenPlayer = `${mainPlayer} .woodenPlayer`;
  const woodenContentBox = `${mainPlayer} .woodenContainer .contentBox`;
  const echoStreamContainer = `${echoStreamPlayer} .echoStream__container`;
  const echoStreamControls = `${echoStreamContainer} .echoStream__content .echoStream__controls`;

  const auroraPlay = `${mainPlayer} .auroraPlay`;
  const auroraAudioDetails = `${mainPlayer} .details-play-pause`;
  const auroraAudioStuff = `${auroraPlay} .audio-stuff`;

  // Default styles applied to all themes
  const defaultStyles = `
		${getTypoCSS(`${auroraAudioDetails} .details h3`, stationName?.typo).styles}
		${getTypoCSS(`${auroraAudioDetails} .details p`, artistFmName?.typo).styles}
		${
      getTypoCSS(
        `${echoStreamContainer} .echoStream__content .echoStream__info h1`,
        stationName?.typo
      ).styles
    }
		${
      getTypoCSS(
        `${echoStreamContainer} .echoStream__content .echoStream__info p`,
        artistFmName?.typo
      ).styles
    }
		${getTypoCSS(`${woodenContentBox} .title`, stationName?.typo).styles}
		${getTypoCSS(`${woodenContentBox} .info .time`, timeStamp?.typo).styles}

    `;

  // Theme-specific styles
  const themes = {
    minimal: `
            ${minimalPlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
        `,
    standard: `
            ${bCirclePlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${bCirclePlayer} .plyr__control {
                ${isValidCSS("width", width)}
            }
        `,
    ultimate: ` 
           ${ultimatePlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${ultimatePlayer} .bRadioPlayer{
                ${isValidCSS("width", width)}
            }
        `,
    advanced: `
           ${advancedPlayer} {
                background: ${background};
           }
        `,
    echoStream: `
            ${echoStreamPlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${echoStreamContainer} {
                ${isValidCSS("width", width)}
                background-image: linear-gradient(rgba(15, 17, 21, 0.55), rgba(15, 17, 21, 0.55)), url('${radioBg}');
                backdrop-filter: blur(${Number(echoStream?.blur) || 0}px);
            }
            ${echoStreamContainer} .echoStream__content .echoStream__info h1 {
                ${isValidCSS("color", stationName?.color)}
            }
            ${echoStreamContainer} .echoStream__content .echoStream__info p {
                ${isValidCSS("color", artistFmName?.color)}
            }
            ${echoStreamPlayer} .echoStream__volume-control button svg, ${echoStreamContainer} button svg, ${echoStreamControls} .echoStream__live-indicator span:last-child  {
                ${isValidCSS("color", contentColor)}
            }
            ${echoStreamPlayer} .echoStream__bg-blur {
                filter: blur(${Number(echoStream?.blur) || 0}px);
            }

            ${echoStreamContainer} .echoStream__content .echoStream__play-button svg {
                ${isValidCSS("color", playBtnColor)}
            }
        `,
    auroraPlay: `  
            ${auroraPlay} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${auroraPlay} .auroraContainer {
                ${isValidCSS("width", width)}
                ${isValidCSS("background-color", background)}
            }
            ${auroraAudioDetails} .play-pause-btn {
                ${isValidCSS("border-color", contentColor)}
            }
            ${auroraAudioDetails} .details h3 {
                ${isValidCSS("color", stationName?.color)}
            }
            ${auroraAudioDetails} .details p {
                ${isValidCSS("color", artistFmName?.color)}
            }
            ${auroraAudioStuff} .details-play-pause .play-pause-btn svg, ${auroraAudioStuff} .volume-audioTime .vol-and-share-btn svg, ${auroraAudioStuff} .volume-audioTime .currentTime .time {
                ${isValidCSS("color", contentColor)}
            }

        `,
    wooden: `
            ${woodenPlayer} {
                ${isValidCSS("justify-content", playerPosition)}
            }
            ${woodenPlayer} .woodenContainer {
                ${isValidCSS("width", width)}
                ${isValidCSS("background-color", background)}
            }
            ${woodenContentBox} .title{
                ${isValidCSS("color", stationName?.color)}
                ${isValidCSS("background-color", stationName?.bgColor)}
                transition: all 0.3s ease-in-out;
            }
            ${woodenContentBox} .woodenControls .play-pause-btn svg, ${woodenContentBox} .woodenControls .toggleVol svg, ${woodenContentBox} .info .wooden-live-indicator  {
                ${isValidCSS("color", contentColor)}
            }
            ${woodenContentBox} .woodenControls input::-webkit-slider-runnable-track {
                ${isValidCSS("background-color", contentColor)}
            }
            ${woodenContentBox} .woodenControls  input::-webkit-slider-thumb {
                ${isValidCSS("background-color", contentColor)}
            }
            ${woodenContentBox} .info .time {
                ${isValidCSS("color", timeStamp?.color)}
                ${isValidCSS("background-color", timeStamp?.bgColor)}
                transition: all 0.3s ease-in-out;
            }
        `,
  };

  const appliedStyles = themes[playerType] || "";

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: defaultStyles + appliedStyles,
      }}
    />
  );
};

export default Style;
