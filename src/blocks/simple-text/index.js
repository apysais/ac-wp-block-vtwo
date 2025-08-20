import { registerBlockType } from '@wordpress/blocks';
import { RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, ColorPalette } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import Edit from './edit';
import './style.scss';

registerBlockType('ac-wp-block-demo-v2/simple-text', {
    title: __('Simple Text', 'ac-wp-block-demo-v2'),
    description: __('A simple text block with color options', 'ac-wp-block-demo-v2'),
    category: 'text',
    icon: 'text',
    attributes: {
        content: {
            type: 'string',
            source: 'html',
            selector: 'p',
        },
        textColor: {
            type: 'string',
            default: '#000000',
        },
    },
    edit: Edit,
    save: ({ attributes }) => {
        const { content, textColor } = attributes;
        return (
            <p style={{ color: textColor }}>
                <RichText.Content value={content} />
            </p>
        );
    },
});