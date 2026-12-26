import { isValidCSS } from "../../../../bpl-tools/utils/getCSS";
import { safeColor, safeWidth } from "../../utils/safeCss";
import radioBg from "../../../public/images/ultimate-poster.png";

const Style = ({ attributes, id }) => {
  const { radioPlayer = {}, radioStyles = {} } = attributes;
  const { playerType } = radioPlayer;
  const {
    playerWidth = "100%",
    backgroundColor = "#f09f8b",
    echoStream = {},
  } = radioStyles;
  // Saved style values go into a style sheet, so only a real colour or width is used (the same checks run in
  // PHP when the block is rendered).
  const background = safeColor(backgroundColor, "#f09f8b");
  const contentColor = safeColor(radioStyles?.contentColor, "#fff");
  const width = safeWidth(playerWidth, "100%");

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
    ${auroraAudioDetails} .details h3 { font-size: 18px; }
    ${auroraAudioDetails} .details p { font-size: 15px; }
    ${echoStreamContainer} .echoStream__content .echoStream__info h1 { font-size: 18px; }
    ${echoStreamContainer} .echoStream__content .echoStream__info p { font-size: 15px; }
    ${woodenContentBox} .title { font-size: 18px; }
    ${woodenContentBox} .info .time { font-size: 18px; }
    `;

  // Theme-specific styles
  const themes = {
    minimal: `
            ${minimalPlayer} {
                justify-content: center;
            }
        `,
    standard: `
            ${bCirclePlayer} {
                justify-content: center;
            }
            ${bCirclePlayer} .plyr__control {
                ${isValidCSS("width", width)}
            }
        `,
    ultimate: ` 
           ${ultimatePlayer} {
                justify-content: center;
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
                justify-content: center;
            }
            ${echoStreamContainer} {
                ${isValidCSS("width", width)}
                background-image: linear-gradient(rgba(15, 17, 21, 0.55), rgba(15, 17, 21, 0.55)), url('${radioBg}');
                backdrop-filter: blur(${Number(echoStream?.blur) || 0}px);
            }
            ${echoStreamContainer} .echoStream__content .echoStream__info h1 {
                color: #fff;
            }
            ${echoStreamContainer} .echoStream__content .echoStream__info p {
                color: #fff;
            }
            ${echoStreamPlayer} .echoStream__volume-control button svg, ${echoStreamContainer} button svg, ${echoStreamControls} .echoStream__live-indicator span:last-child  {
                ${isValidCSS("color", contentColor)}
            }
            ${echoStreamPlayer} .echoStream__bg-blur {
                filter: blur(${Number(echoStream?.blur) || 0}px);
            }

            ${echoStreamContainer} .echoStream__content .echoStream__play-button svg {
                color: red;
            }
        `,
    auroraPlay: `  
            ${auroraPlay} {
                justify-content: center;
            }
            ${auroraPlay} .auroraContainer {
                ${isValidCSS("width", width)}
                ${isValidCSS("background-color", background)}
            }
            ${auroraAudioDetails} .play-pause-btn {
                ${isValidCSS("border-color", contentColor)}
            }
            ${auroraAudioDetails} .details h3 {
                color: #fff;
            }
            ${auroraAudioDetails} .details p {
                color: #fff;
            }
            ${auroraAudioStuff} .details-play-pause .play-pause-btn svg, ${auroraAudioStuff} .volume-audioTime .vol-and-share-btn svg, ${auroraAudioStuff} .volume-audioTime .currentTime .time {
                ${isValidCSS("color", contentColor)}
            }

        `,
    wooden: `
            ${woodenPlayer} {
                justify-content: center;
            }
            ${woodenPlayer} .woodenContainer {
                ${isValidCSS("width", width)}
                ${isValidCSS("background-color", background)}
            }
            ${woodenContentBox} .title{
                color: #fff;
                background-color: #50241b;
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
                color: #fff;
                background-color: #50241b;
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
