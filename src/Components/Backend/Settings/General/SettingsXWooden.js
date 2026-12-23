import { SelectControl, TextControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { updateData } from '../../../../../../bpl-tools/utils/functions'; 
import { playerTypeOptions } from '../../../../utils/options';
import { playerTypeSwitch } from '../../../../utils/functions'; 
import ProNotice from '../ProNotice';

const SettingsXWooden = ({ setAttributes, attributes }) => {
    const { radioPlayer } = attributes; 
    const { streamURL, stationName, fetchNameFromUrl, playerType } = radioPlayer; 

    return (
        <>
            <SelectControl
                label={__("Radio Player Type:", "streamcast")}
                labelPosition='left'
                value={playerType}
                options={playerTypeOptions}
                onChange={(val) => setAttributes(playerTypeSwitch(val, attributes))}
            />
            <TextControl
                help={__("If your site uses https://, the stream URL must use https:// too.", "streamcast")}
                label={__("Stream URL", "streamcast")}
                value={streamURL}
                onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "streamURL") })}
            />
            <TextControl
                label={__("Station Name*", "streamcast")}
                value={stationName}
                onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "stationName") })}
            />
            <ToggleControl
                label={__('Fetch From URL', 'streamcast')}
                checked={fetchNameFromUrl}
                onChange={(e) => setAttributes({ radioPlayer: updateData(radioPlayer, e, "fetchNameFromUrl") })}
                help={__("If the station name cannot be read from the URL, the station name above is used.", "streamcast")}
            />

            <ProNotice>
                {__('Vintage textures, hover effects and time styling are available in StreamCast Pro.', 'streamcast')}
            </ProNotice>
        </>
    )
}

export default SettingsXWooden;
