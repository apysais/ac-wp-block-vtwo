import { registerBlockType } from '@wordpress/blocks';
import { RichText, InspectorControls, MediaUpload } from '@wordpress/block-editor';
import { Button, PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

registerBlockType('ac-wp-block-demo-v2/card', {
    title: __('Card', 'ac-wp-block-demo-v2'),
    category: 'layout',
    icon: 'format-image',
    attributes: {
        title: {
            type: 'string',
            source: 'html',
            selector: 'h3',
        },
        content: {
            type: 'string',
            source: 'html',
            selector: 'p',
        },
        imageUrl: {
            type: 'string',
        },
        imageAlt: {
            type: 'string',
        },
    },
    edit: ({ attributes, setAttributes }) => {
        const { title, content, imageUrl, imageAlt } = attributes;

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Card Settings', 'ac-wp-block-demo-v2')}>
                        {/* Add controls here */}
                    </PanelBody>
                </InspectorControls>
                
                <div className="card-block">
                    {imageUrl && (
                        <img src={imageUrl} alt={imageAlt} className="card-image" />
                    )}
                    <MediaUpload
                        onSelect={(media) => setAttributes({ 
                            imageUrl: media.url, 
                            imageAlt: media.alt 
                        })}
                        type="image"
                        value={imageUrl}
                        render={({ open }) => (
                            <Button onClick={open}>
                                {!imageUrl ? __('Upload Image', 'ac-wp-block-demo-v2') : __('Change Image', 'ac-wp-block-demo-v2')}
                            </Button>
                        )}
                    />
                    <RichText
                        tagName="h3"
                        value={title}
                        onChange={(newTitle) => setAttributes({ title: newTitle })}
                        placeholder={__('Card Title...', 'ac-wp-block-demo-v2')}
                    />
                    <RichText
                        tagName="p"
                        value={content}
                        onChange={(newContent) => setAttributes({ content: newContent })}
                        placeholder={__('Card content...', 'ac-wp-block-demo-v2')}
                    />
                </div>
            </>
        );
    },
    save: ({ attributes }) => {
        const { title, content, imageUrl, imageAlt } = attributes;
        
        return (
            <div className="card-block">
                {imageUrl && (
                    <img src={imageUrl} alt={imageAlt} className="card-image" />
                )}
                <RichText.Content tagName="h3" value={title} />
                <RichText.Content tagName="p" value={content} />
            </div>
        );
    },
});