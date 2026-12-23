import React from 'react';
import { PanelBody, RangeControl, SelectControl, TextControl, ToggleControl, __experimentalNumberControl as NumberControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { playerTypeOptions, skins } from '../../../../utils/options';
import { updateData } from '../../../../../../bpl-tools/utils/functions'; 
import { playerTypeSwitch, skinSwitch } from '../../../../utils/functions';
import { perUnit, pxUnit } from '../../../../../../bpl-tools/utils/options'; 
import ProNotice from '../ProNotice';

const General = ({ attributes, setAttributes }) => {
    const { radioPlayer = {}, radioStyles = {} } = attributes;
    const { playerWidth } = radioStyles;
    const { playerType, streamURL, stationName, welcomeMessage, skin = {}, fetchNameFromUrl } = radioPlayer;


    return <>
        <PanelBody className='bPlPanelBody' title={__("Player", "streamcast")} >
            <SelectControl
                label={__("Radio Player Type:", "streamcast")}
                labelPosition='left'
                value={playerType}
                options={playerTypeOptions}
                onChange={(val) => setAttributes(playerTypeSwitch(val, attributes))}
            />

            {/* Minimal Settings */}
            {
                playerType === "minimal" && <>
                    <TextControl
                        help={__("If your site uses https://, the stream URL must use https:// too.", "streamcast")}
                        label={__("Stream Source", "streamcast")}
                        value={streamURL}
                        onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "streamURL") })}
                    />

                    <ProNotice>
                        {__('Player position (left, center, right) is available in StreamCast Pro.', 'streamcast')}
                    </ProNotice>

                    

                </>
            }

            {/* Standard Settings */}
            {
                playerType === "standard" && <>
                    <TextControl
                        help={__("If your site uses https://, the stream URL must use https:// too.", "streamcast")}
                        label={__("Stream URL*", "streamcast")}
                        value={streamURL}
                        onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "streamURL") })}
                    />
                    <TextControl
                        label={__("Station Name*", "streamcast")}
                        value={stationName}
                        onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "stationName") })}
                    />
                    
                    <TextControl
                        label={__("Welcome Message*", "streamcast")}
                        value={welcomeMessage}
                        onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "welcomeMessage") })}
                    />

                    <SelectControl
                        label={__("Skins:", "streamcast")}
                        labelPosition='left'
                        value={skin.name === "b_circle" ? "b_circle" : "classic"}
                        options={skins}
                        onChange={(val) => setAttributes(skinSwitch(val, attributes))}
                    />

                    {
                        skin.name === "b_circle" && <UnitControl
                            label={__("Player Width", "streamcast")}
                            value={playerWidth}
                            units={[pxUnit(), perUnit()]}
                            onChange={(v) =>
                                setAttributes({
                                    radioStyles: updateData(radioStyles, v, "playerWidth")
                                })
                            }
                        />
                    }

                    <ProNotice>
                        {__('Auto Play, Initial Volume Control, Fetch Station Name from URL and player position (left, center, right) are available in StreamCast Pro.', 'streamcast')}
                    </ProNotice>     
                </>
            }

            {/* Advance Settings */}
            {
                playerType === "advanced" && <>
                    <TextControl
                        help={__("If your site uses https://, the stream URL must use https:// too.", "streamcast")}
                        label={__("Stream Source", "streamcast")}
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
                        help={__("The welcome message won't be shown if you fetch the name from the URL.", "streamcast")}
                    />
                    <TextControl
                        label={__("Welcome Message*", "streamcast")}
                        value={welcomeMessage}
                        onChange={(val) => setAttributes({ radioPlayer: updateData(radioPlayer, val, "welcomeMessage") })}
                    /> 

                    <ProNotice>
                        {__('Custom Artwork Image (94x94 px), Auto Play, Initial Volume Control, Show/Hide Play Time, a background colour picker for this player and player position (left, center, right) are available in StreamCast Pro.', 'streamcast')}
                    </ProNotice>
                </>
            }

        </PanelBody>
    </>;
}


export default General;