import { registerBlockType } from '@wordpress/blocks';
import { 
    InspectorControls, 
    useBlockProps 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    RangeControl, 
    SelectControl, 
    ToggleControl 
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';

// Import the styles
import './style.scss';

const Edit = ({ attributes, setAttributes }) => {
    const { postsToShow, displayDate, displayExcerpt, categories } = attributes;
    const blockProps = useBlockProps();
    
    // Get categories for selection
    const { categoriesList } = useSelect((select) => {
        return {
            categoriesList: select(coreStore).getEntityRecords('taxonomy', 'category', { per_page: -1 })
        };
    }, []);
    
    const categoryOptions = categoriesList ? categoriesList.map((category) => ({
        value: category.id,
        label: category.name
    })) : [];
    
    // Add "All Categories" option
    categoryOptions.unshift({ value: '', label: __('All Categories', 'ac-wp-block-demo-v2') });
    
    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Settings', 'ac-wp-block-demo-v2')}>
                    <RangeControl
                        label={__('Number of posts', 'ac-wp-block-demo-v2')}
                        value={postsToShow}
                        onChange={(value) => setAttributes({ postsToShow: value })}
                        min={1}
                        max={10}
                    />
                    
                    <SelectControl
                        label={__('Select Category', 'ac-wp-block-demo-v2')}
                        value={categories}
                        options={categoryOptions}
                        onChange={(value) => setAttributes({ categories: value })}
                        multiple={true}
                    />
                    
                    <ToggleControl
                        label={__('Display date', 'ac-wp-block-demo-v2')}
                        checked={displayDate}
                        onChange={() => setAttributes({ displayDate: !displayDate })}
                    />
                    
                    <ToggleControl
                        label={__('Display excerpt', 'ac-wp-block-demo-v2')}
                        checked={displayExcerpt}
                        onChange={() => setAttributes({ displayExcerpt: !displayExcerpt })}
                    />
                </PanelBody>
            </InspectorControls>
            
            <div className="recent-posts-placeholder">
                <h3>{__('Recent Posts Block', 'ac-wp-block-demo-v2')}</h3>
                <p>{__('This block will display recent posts on the frontend. Current settings:', 'ac-wp-block-demo-v2')}</p>
                <ul>
                    <li>{__('Number of posts:', 'ac-wp-block-demo-v2')} {postsToShow}</li>
                    <li>{__('Display date:', 'ac-wp-block-demo-v2')} {displayDate ? __('Yes', 'ac-wp-block-demo-v2') : __('No', 'ac-wp-block-demo-v2')}</li>
                    <li>{__('Display excerpt:', 'ac-wp-block-demo-v2')} {displayExcerpt ? __('Yes', 'ac-wp-block-demo-v2') : __('No', 'ac-wp-block-demo-v2')}</li>
                </ul>
            </div>
        </div>
    );
};

registerBlockType('ac-wp-block-demo-v2/dynamic-blocks', {
    title: __('Recent Posts', 'ac-wp-block-demo-v2'),
    description: __('Display a list of recent posts.', 'ac-wp-block-demo-v2'),
    icon: 'list-view',
    category: 'widgets',
    attributes: {
        postsToShow: {
            type: 'number',
            default: 3,
        },
        displayDate: {
            type: 'boolean',
            default: true,
        },
        displayExcerpt: {
            type: 'boolean',
            default: false,
        },
        categories: {
            type: 'array',
            default: [],
        },
    },
    edit: Edit,
    // For dynamic blocks, save should return null
    save: () => null,
});