import { RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, ColorPalette } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const Edit = ({ attributes, setAttributes }) => {
    const { content, textColor } = attributes;

    const colors = [
        { name: 'black', color: '#000000' },
        { name: 'white', color: '#ffffff' },
        { name: 'red', color: '#cc433c' },
        { name: 'orange', color: '#d39f4a' },
        { name: 'green', color: '#50a684' },
        { name: 'blue', color: '#417e9a' },
        { name: 'purple', color: '#7a5c9e' },
    ];

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Text Settings', 'ac-wp-block-demo-v2')}>
                    <p>{__('Text Color', 'ac-wp-block-demo-v2')}</p>
                    <ColorPalette
                        colors={colors}
                        value={textColor}
                        onChange={(color) => setAttributes({ textColor: color })}
                    />
                </PanelBody>
            </InspectorControls>
            <RichText
                tagName="p"
                style={{ color: textColor }}
                value={content}
                onChange={(newContent) => setAttributes({ content: newContent })}
                placeholder={__('Write your text...', 'ac-wp-block-demo-v2')}
            />
        </>
    );
};

export default Edit;