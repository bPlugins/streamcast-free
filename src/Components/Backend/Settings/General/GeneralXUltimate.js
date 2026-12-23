import { SelectControl, TextControl, ToggleControl, __experimentalNumberControl as NumberControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { playerTypeOptions } from '../../../../utils/options';
import { updateData } from '../../../../../../bpl-tools/utils/functions'; 
import { Tab } from '../../../../Panel/Tab/Tab'; 
import { playerTypeSwitch } from '../../../../utils/functions'; 
import ProNotice from '../ProNotice';

const GeneralXUltimate = ({ attributes, setAttributes }) => {
    const { radioPlayer } = attributes; 
    const { playerType, streamURL, stationName, streamProvider, streamPort, streamMountPoint, fetchNameFromUrl } = radioPlayer;



    return <>
        <SelectControl
            label={__("Radio Player Type:", "streamcast")}
            labelPosition='left'
            value={playerType}
            options={playerTypeOptions}
            onChange={(val) => setAttributes(playerTypeSwitch(val, attributes))}
        />

        <p>{__('Stream Provider*', 'streamcast')}</p>
        <Tab
            value={streamProvider}
            options={[
                { label: __("SHOUT cast", "streamcast"), value: "shout-cast" },
                { label: __("Ice cast", "streamcast"), value: "ice-cast" },
                { label: __("Other", "streamcast"), value: "other" }
            ]}
            onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "streamProvider") })}
        />

        <TextControl
            label={__("Stream Source", "streamcast")}
            value={streamURL}
            onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "streamURL") })}
        />

        {
            streamProvider !== "other" && <NumberControl
                label={__("Stream Port", "streamcast")}
                labelPosition='left'
                isShiftStepEnabled={true}
                onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "streamPort") })}
                shiftStep={1}
                value={streamPort}
            />
        }

        {
            streamProvider === "ice-cast" && <TextControl
                label={__("Stream Mount Point", "streamcast")}
                value={streamMountPoint}
                onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "streamMountPoint") })}
            />
        }

        <TextControl
            label={__("Station Name*", "streamcast")}
            value={stationName}
            onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "stationName") })}
        />
        <ToggleControl
            label={__('Fetch From URL', 'streamcast')}
            checked={fetchNameFromUrl}
            onChange={(e) => setAttributes({ radioPlayer: updateData(radioPlayer, e, "fetchNameFromUrl") })}
            help={__("If the Fetch From URL is checked, use the station name from the stream URL if available; otherwise, use the name set above.", "streamcast")}
        /> 

        <ProNotice>
            {__('More themes (Bittersweet, Lightsea Green), your own poster and background image, and custom colours are available in StreamCast Pro.', 'streamcast')}
        </ProNotice>

        
    </>;
}


export default GeneralXUltimate;
