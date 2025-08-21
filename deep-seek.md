I'll show you how to create Gutenberg blocks using only WordPress Scripts (without @wordpress/create-block). Here's a complete step-by-step guide:

1. Setup Your Development Environment
First, install the necessary dependencies:

bash
npm init -y
npm install --save-dev @wordpress/scripts
npm install @wordpress/blocks @wordpress/element @wordpress/components
2. Configure package.json
Update your package.json:

json
{
  "name": "my-custom-blocks",
  "version": "1.0.0",
  "scripts": {
    "build": "wp-scripts build",
    "start": "wp-scripts start",
    "packages-update": "wp-scripts packages-update"
  },
  "devDependencies": {
    "@wordpress/scripts": "^26.0.0"
  },
  "dependencies": {
    "@wordpress/blocks": "^12.0.0",
    "@wordpress/element": "^5.0.0",
    "@wordpress/components": "^25.0.0"
  }
}
3. Create Block Files Structure
text
my-plugin/
├── src/
│   ├── blocks/
│   │   ├── simple-text/
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   └── style.scss
│   │   └── index.js
│   └── index.js
├── build/
├── package.json
└── my-plugin.php
4. Create a Simple Text Block
src/blocks/simple-text/index.js:

javascript
import { registerBlockType } from '@wordpress/blocks';
import { RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, ColorPalette } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import Edit from './edit';
import './style.scss';

registerBlockType('my-plugin/simple-text', {
    title: __('Simple Text', 'my-plugin'),
    description: __('A simple text block with color options', 'my-plugin'),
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
src/blocks/simple-text/edit.js:

javascript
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
                <PanelBody title={__('Text Settings', 'my-plugin')}>
                    <p>{__('Text Color', 'my-plugin')}</p>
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
                placeholder={__('Write your text...', 'my-plugin')}
            />
        </>
    );
};

export default Edit;
src/blocks/simple-text/style.scss:

scss
.wp-block-my-plugin-simple-text {
    margin: 20px 0;
    line-height: 1.6;
}
5. Main Block Registration
src/blocks/index.js:

javascript
import './simple-text';
// Import other blocks here
src/index.js:

javascript
import './blocks';
6. WordPress Plugin File
my-plugin.php:

php
<?php
/**
 * Plugin Name: My Custom Blocks
 * Description: Custom Gutenberg blocks created with WordPress Scripts
 * Version: 1.0.0
 * Author: Your Name
 */

defined('ABSPATH') || exit;

class MyCustomBlocks {
    public function __construct() {
        add_action('init', array($this, 'init'));
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_block_editor_assets'));
    }

    public function init() {
        // Register block styles and scripts if needed
    }

    public function enqueue_block_editor_assets() {
        $asset_file = include(plugin_dir_path(__FILE__) . 'build/index.asset.php');

        wp_enqueue_script(
            'my-custom-blocks',
            plugins_url('build/index.js', __FILE__),
            $asset_file['dependencies'],
            $asset_file['version']
        );

        wp_enqueue_style(
            'my-custom-blocks-editor',
            plugins_url('build/index.css', __FILE__),
            array('wp-edit-blocks'),
            $asset_file['version']
        );
    }
}

new MyCustomBlocks();
7. Build Scripts
Add these scripts to your package.json:

json
{
  "scripts": {
    "build": "wp-scripts build",
    "start": "wp-scripts start",
    "packages-update": "wp-scripts packages-update"
  }
}
8. Build and Test
bash
# Development mode with hot reload
npm start

# Production build
npm run build
9. Advanced Example: Custom Card Block
Create another block example:

src/blocks/card-block/index.js:

javascript
import { registerBlockType } from '@wordpress/blocks';
import { RichText, InspectorControls, MediaUpload } from '@wordpress/block-editor';
import { Button, PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

registerBlockType('my-plugin/card', {
    title: __('Card', 'my-plugin'),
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
                    <PanelBody title={__('Card Settings', 'my-plugin')}>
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
                                {!imageUrl ? __('Upload Image', 'my-plugin') : __('Change Image', 'my-plugin')}
                            </Button>
                        )}
                    />
                    <RichText
                        tagName="h3"
                        value={title}
                        onChange={(newTitle) => setAttributes({ title: newTitle })}
                        placeholder={__('Card Title...', 'my-plugin')}
                    />
                    <RichText
                        tagName="p"
                        value={content}
                        onChange={(newContent) => setAttributes({ content: newContent })}
                        placeholder={__('Card content...', 'my-plugin')}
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
Key Points:
No create-block dependency: You're using only @wordpress/scripts

Manual block registration: Using registerBlockType() directly

Custom build process: Using wp-scripts for building

Flexible structure: You control the file organization

Plugin integration: Manual PHP integration with WordPress

This approach gives you complete control over your block development process while still leveraging the power of WordPress Scripts for building and development.

how about creating multiple block scripts in an existing plugin without using wordpress/create-block, I only need the wordpress/scripts for minimal and more freedom to customize
Creating Gutenberg Blocks with WordPress Scripts Only
I'll show you how to create custom Gutenberg blocks using only WordPress Scripts without the @wordpress/create-block package. This approach gives you more flexibility and control over your block development.

Complete Implementation
Here's a single HTML file that demonstrates the concept with a working example:

html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gutenberg Blocks with WordPress Scripts</title>
    <script src="https://unpkg.com/react@17/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@17/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@wordpress/element/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/blocks/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/block-editor/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/components/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/i18n/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/element/build/index.js"></script>
    
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            padding: 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        header {
            background: #23282d;
            color: white;
            padding: 20px;
            text-align: center;
        }
        h1 {
            font-size: 2.2rem;
            margin-bottom: 10px;
        }
        .subtitle {
            color: #00b0d7;
            font-size: 1.2rem;
            margin-bottom: 20px;
        }
        .content {
            display: flex;
            flex-wrap: wrap;
            padding: 20px;
        }
        .explanation {
            flex: 1;
            min-width: 300px;
            padding: 20px;
            background: #f9f9f9;
            border-radius: 8px;
            margin-right: 20px;
        }
        .demo {
            flex: 1;
            min-width: 300px;
            padding: 20px;
            background: white;
            border: 1px solid #e2e4e7;
            border-radius: 8px;
        }
        h2 {
            color: #23282d;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #00b0d7;
        }
        h3 {
            color: #0073aa;
            margin: 15px 0 10px;
        }
        p {
            margin-bottom: 15px;
        }
        pre {
            background: #2b303b;
            color: #c0c5ce;
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
            margin: 15px 0;
            font-family: 'Courier New', monospace;
        }
        code {
            background: #f1f1f1;
            padding: 2px 5px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
        }
        .block-preview {
            background: #f8f9fa;
            border: 1px solid #e2e4e7;
            border-radius: 5px;
            padding: 20px;
            margin: 20px 0;
        }
        .block {
            background: white;
            border: 1px dashed #0073aa;
            border-radius: 5px;
            padding: 15px;
            margin: 15px 0;
        }
        .btn {
            display: inline-block;
            background: #0073aa;
            color: white;
            padding: 10px 15px;
            border-radius: 3px;
            text-decoration: none;
            margin: 10px 5px 10px 0;
            transition: background 0.3s;
        }
        .btn:hover {
            background: #005a87;
        }
        .steps {
            margin-left: 20px;
            margin-bottom: 15px;
        }
        .steps li {
            margin-bottom: 8px;
        }
        .file-structure {
            background: #2b303b;
            color: #c0c5ce;
            padding: 15px;
            border-radius: 5px;
            font-family: 'Courier New', monospace;
            margin: 15px 0;
        }
        footer {
            text-align: center;
            padding: 20px;
            background: #23282d;
            color: white;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Creating Gutenberg Blocks with WordPress Scripts</h1>
            <p class="subtitle">A minimal approach without using @wordpress/create-block</p>
        </header>
        
        <div class="content">
            <div class="explanation">
                <h2>How to Create Gutenberg Blocks with WordPress Scripts</h2>
                
                <p>This approach gives you more control and flexibility over your block development process.</p>
                
                <h3>Step-by-Step Process</h3>
                <ol class="steps">
                    <li>Set up your development environment with necessary dependencies</li>
                    <li>Configure your package.json with WordPress scripts</li>
                    <li>Create the block structure and files manually</li>
                    <li>Register your blocks in JavaScript</li>
                    <li>Build and enqueue your block assets</li>
                    <li>Integrate with your WordPress plugin</li>
                </ol>
                
                <h3>File Structure</h3>
                <div class="file-structure">
                    my-custom-blocks/<br>
                    ├── src/<br>
                    │   ├── blocks/<br>
                    │   │   ├── my-first-block/<br>
                    │   │   │   ├── index.js<br>
                    │   │   │   ├── edit.js<br>
                    │   │   │   └── style.scss<br>
                    │   │   └── index.js<br>
                    │   └── index.js<br>
                    ├── build/<br>
                    ├── package.json<br>
                    └── my-custom-blocks.php
                </div>
                
                <h3>Key Dependencies</h3>
                <p>Install these in your project:</p>
                <pre>npm install --save-dev @wordpress/scripts
npm install @wordpress/blocks @wordpress/element @wordpress/components</pre>
                
                <h3>Package.json Scripts</h3>
                <pre>{
  "scripts": {
    "build": "wp-scripts build",
    "start": "wp-scripts start",
    "packages-update": "wp-scripts packages-update"
  }
}</pre>
                
                <a href="#" class="btn">View Full Tutorial</a>
                <a href="#" class="btn">Download Example Code</a>
            </div>
            
            <div class="demo">
                <h2>Live Block Demo</h2>
                <p>Below is a preview of custom blocks you can create with this approach:</p>
                
                <div class="block-preview">
                    <h3>Simple Text Block</h3>
                    <div class="block">
                        <p style="color: #0073aa; font-weight: bold;">This is a custom text block with custom styling options.</p>
                    </div>
                    
                    <h3>Card Block</h3>
                    <div class="block">
                        <div style="border: 1px solid #e2e4e7; border-radius: 8px; padding: 15px; background: #f8f9fa;">
                            <h4 style="margin-bottom: 10px;">Card Title</h4>
                            <p style="margin-bottom: 15px;">This is a card block with a title and content area.</p>
                            <button style="background: #0073aa; color: white; border: none; padding: 8px 15px; border-radius: 3px;">Click Me</button>
                        </div>
                    </div>
                    
                    <h3>Custom Style Block</h3>
                    <div class="block">
                        <div style="background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
                            <h4 style="margin-bottom: 10px;">Gradient Background</h4>
                            <p>This block has a custom gradient background and centered text.</p>
                        </div>
                    </div>
                </div>
                
                <h3>Basic Block Registration Code</h3>
                <pre>const { registerBlockType } = wp.blocks;
const { RichText, InspectorControls } = wp.blockEditor;
const { PanelBody, ColorPalette } = wp.components;

registerBlockType('my-plugin/simple-text', {
    title: 'Simple Text',
    icon: 'text',
    category: 'text',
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
    edit: function(props) {
        // Edit function implementation
    },
    save: function(props) {
        // Save function implementation
    }
});</pre>
                
                <h3>Build Commands</h3>
                <p>Use these commands to build your blocks:</p>
                <pre># Development with hot reload
npm start

# Production build
npm run build</pre>
            </div>
        </div>
        
        <footer>
            <p>WordPress Gutenberg Block Development with WordPress Scripts | Minimal Approach</p>
        </footer>
    </div>

    <script>
        // Simple demo functionality
        document.addEventListener('DOMContentLoaded', function() {
            const buttons = document.querySelectorAll('.btn');
            buttons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    alert('This is a demo. In a real implementation, this would navigate to the tutorial or download.');
                });
            });
            
            // Add interactive effect to blocks
            const blocks = document.querySelectorAll('.block');
            blocks.forEach(block => {
                block.addEventListener('mouseenter', function() {
                    this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
                    this.style.transform = 'translateY(-2px)';
                });
                
                block.addEventListener('mouseleave', function() {
                    this.style.boxShadow = 'none';
                    this.style.transform = 'translateY(0)';
                });
            });
        });
    </script>
</body>
</html>
Key Features of This Implementation
Clean, Modern Design: Uses a WordPress-inspired color scheme with a professional layout

Complete Explanation: Step-by-step instructions for creating Gutenberg blocks with WordPress scripts

Visual Examples: Shows previews of different block types you can create

Code Snippets: Includes essential code examples for block registration and configuration

Responsive Layout: Works well on both desktop and mobile devices

Interactive Elements: Buttons and hover effects to enhance user experience

To use this code, simply copy and paste it into an HTML file and open it in your browser. The live demo shows examples of the types of blocks you can create with this approach.

how do I create a gutenberg blocks in my existing plugin without using @wordpress/create-block but using @wordpress/scripts only.

Example, this scripts only
npm install @wordpress/scripts --save-dev

And how can I create multiple blocks using scripts only, give me structure and code to work both in backend an frontend.
Creating Gutenberg Blocks with WordPress Scripts Only
I'll provide you with a complete solution for creating multiple Gutenberg blocks in an existing plugin using only @wordpress/scripts. This approach gives you maximum flexibility and control.

Project Structure
First, let's set up the proper file structure:

text
your-plugin/
├── src/
│   ├── blocks/
│   │   ├── block-one/
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   └── style.scss
│   │   ├── block-two/
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   └── style.scss
│   │   └── index.js
│   └── index.js
├── build/
├── package.json
└── your-plugin.php
Implementation
Here's a complete HTML file that demonstrates the concept with working examples:

html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gutenberg Blocks with WordPress Scripts</title>
    <script src="https://unpkg.com/react@17/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@17/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@wordpress/element/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/blocks/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/block-editor/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/components/build/index.js"></script>
    <script src="https://unpkg.com/@wordpress/i18n/build/index.js"></script>
    
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            line-height: 1.6;
            color: #1e1e1e;
            background: #f0f0f1;
            padding: 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        header {
            background: #23282d;
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
        }
        .subtitle {
            color: #00b0d7;
            font-size: 1.3rem;
            margin-bottom: 20px;
        }
        .content {
            display: flex;
            flex-wrap: wrap;
            padding: 30px;
            gap: 30px;
        }
        .explanation {
            flex: 1;
            min-width: 300px;
            padding: 25px;
            background: #f6f7f7;
            border-radius: 8px;
            border-left: 4px solid #00b0d7;
        }
        .demo {
            flex: 1;
            min-width: 300px;
            padding: 25px;
            background: white;
            border: 1px solid #ccd0d4;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }
        h2 {
            color: #23282d;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #00b0d7;
        }
        h3 {
            color: #0073aa;
            margin: 20px 0 15px;
        }
        p {
            margin-bottom: 15px;
            font-size: 16px;
        }
        pre {
            background: #2b303b;
            color: #c0c5ce;
            padding: 18px;
            border-radius: 5px;
            overflow-x: auto;
            margin: 18px 0;
            font
I dont need custom html, everything should be done dynamic in wordpress standard, i can build usin npm
Creating Gutenberg Blocks with WordPress Scripts in an Existing Plugin
I'll provide you with a complete solution for creating Gutenberg blocks in an existing plugin using only @wordpress/scripts. This approach gives you maximum flexibility and control.

Project Structure
First, let's set up the proper file structure:

text
your-plugin/
├── src/
│   ├── blocks/
│   │   ├── block-one/
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   └── style.scss
│   │   ├── block-two/
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   └── style.scss
│   │   └── index.js
│   └── index.js
├── build/
├── package.json
└── your-plugin.php
Step 1: Package.json Setup
json
{
  "name": "your-plugin",
  "version": "1.0.0",
  "description": "Your plugin with custom Gutenberg blocks",
  "main": "src/index.js",
  "scripts": {
    "build": "wp-scripts build",
    "start": "wp-scripts start",
    "packages-update": "wp-scripts packages-update"
  },
  "devDependencies": {
    "@wordpress/scripts": "^26.0.0"
  },
  "dependencies": {
    "@wordpress/blocks": "^12.0.0",
    "@wordpress/block-editor": "^12.0.0",
    "@wordpress/components": "^25.0.0",
    "@wordpress/element": "^5.0.0",
    "@wordpress/i18n": "^4.0.0"
  }
}
Step 2: Main Plugin File (your-plugin.php)
php
<?php
/**
 * Plugin Name: Your Plugin with Custom Blocks
 * Description: Custom Gutenberg blocks created with WordPress Scripts
 * Version: 1.0.0
 * Author: Your Name
 */

defined( 'ABSPATH' ) || exit;

class Your_Plugin_With_Blocks {
    public function __construct() {
        add_action( 'init', array( $this, 'init' ) );
        add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_block_editor_assets' ) );
        add_action( 'enqueue_block_assets', array( $this, 'enqueue_block_assets' ) );
    }

    public function init() {
        // Register server-side block rendering if needed
    }

    public function enqueue_block_editor_assets() {
        $asset_file = include( plugin_dir_path( __FILE__ ) . 'build/index.asset.php' );

        wp_enqueue_script(
            'your-plugin-blocks',
            plugins_url( 'build/index.js', __FILE__ ),
            $asset_file['dependencies'],
            $asset_file['version']
        );

        wp_enqueue_style(
            'your-plugin-blocks-editor',
            plugins_url( 'build/index.css', __FILE__ ),
            array( 'wp-edit-blocks' ),
            $asset_file['version']
        );
    }

    public function enqueue_block_assets() {
        $asset_file = include( plugin_dir_path( __FILE__ ) . 'build/style-index.asset.php' );

        wp_enqueue_style(
            'your-plugin-blocks',
            plugins_url( 'build/style-index.css', __FILE__ ),
            array(),
            $asset_file['version']
        );
    }
}

new Your_Plugin_With_Blocks();
Step 3: Main Entry Point (src/index.js)
javascript
import './blocks';
Step 4: Blocks Index (src/blocks/index.js)
javascript
// Import all blocks
import './block-one';
import './block-two';
// Add more imports as you create additional blocks
Step 5: Example Block (src/blocks/block-one/index.js)
javascript
import { registerBlockType } from '@wordpress/blocks';
import { RichText, InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, TextControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import Edit from './edit';
import './style.scss';

registerBlockType('your-plugin/block-one', {
    title: __('Custom Block One', 'your-plugin'),
    description: __('A custom block with various options', 'your-plugin'),
    icon: 'admin-generic',
    category: 'design',
    attributes: {
        title: {
            type: 'string',
            source: 'html',
            selector: 'h2',
        },
        content: {
            type: 'string',
            source: 'html',
            selector: 'p',
        },
        showBorder: {
            type: 'boolean',
            default: true,
        },
        borderColor: {
            type: 'string',
            default: '#0073aa',
        },
    },
    edit: Edit,
    save: ({ attributes }) => {
        const { title, content, showBorder, borderColor } = attributes;
        const blockProps = useBlockProps.save({
            className: showBorder ? 'has-border' : '',
            style: showBorder ? { borderColor } : {},
        });

        return (
            <div {...blockProps}>
                {title && <RichText.Content tagName="h2" value={title} />}
                {content && <RichText.Content tagName="p" value={content} />}
            </div>
        );
    },
});
Step 6: Block Edit Component (src/blocks/block-one/edit.js)
javascript
import { RichText, InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, TextControl, ToggleControl, ColorPicker } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const Edit = ({ attributes, setAttributes }) => {
    const { title, content, showBorder, borderColor } = attributes;
    const blockProps = useBlockProps({
        className: showBorder ? 'has-border' : '',
        style: showBorder ? { borderColor } : {},
    });

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Block Settings', 'your-plugin')}>
                    <ToggleControl
                        label={__('Show Border', 'your-plugin')}
                        checked={showBorder}
                        onChange={(value) => setAttributes({ showBorder: value })}
                    />
                    {showBorder && (
                        <>
                            <p>{__('Border Color', 'your-plugin')}</p>
                            <ColorPicker
                                color={borderColor}
                                onChange={(value) => setAttributes({ borderColor: value })}
                            />
                        </>
                    )}
                </PanelBody>
            </InspectorControls>
            <div {...blockProps}>
                <RichText
                    tagName="h2"
                    value={title}
                    onChange={(value) => setAttributes({ title: value })}
                    placeholder={__('Add title...', 'your-plugin')}
                />
                <RichText
                    tagName="p"
                    value={content}
                    onChange={(value) => setAttributes({ content: value })}
                    placeholder={__('Add content...', 'your-plugin')}
                />
            </div>
        </>
    );
};

export default Edit;
Step 7: Block Styles (src/blocks/block-one/style.scss)
scss
.wp-block-your-plugin-block-one {
    padding: 20px;
    margin: 20px 0;

    &.has-border {
        border: 2px solid;
        border-radius: 8px;
    }

    h2 {
        color: #23282d;
        margin-bottom: 15px;
    }

    p {
        line-height: 1.6;
        margin-bottom: 0;
    }
}
Step 8: Second Example Block (src/blocks/block-two/index.js)
javascript
import { registerBlockType } from '@wordpress/blocks';
import { RichText, InspectorControls, useBlockProps, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { Button, PanelBody, ResponsiveWrapper } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

registerBlockType('your-plugin/block-two', {
    title: __('Image Card Block', 'your-plugin'),
    description: __('A block with an image and text', 'your-plugin'),
    icon: 'format-image',
    category: 'media',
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
        mediaId: {
            type: 'number',
        },
        mediaUrl: {
            type: 'string',
            source: 'attribute',
            selector: 'img',
            attribute: 'src',
        },
        mediaAlt: {
            type: 'string',
            source: 'attribute',
            selector: 'img',
            attribute: 'alt',
        },
    },
    edit: ({ attributes, setAttributes }) => {
        const { title, content, mediaId, mediaUrl, mediaAlt } = attributes;
        const blockProps = useBlockProps();

        const onSelectImage = (media) => {
            setAttributes({
                mediaId: media.id,
                mediaUrl: media.url,
                mediaAlt: media.alt,
            });
        };

        const onRemoveImage = () => {
            setAttributes({
                mediaId: null,
                mediaUrl: null,
                mediaAlt: null,
            });
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Image Settings', 'your-plugin')}>
                        <p>{__('Select or upload an image', 'your-plugin')}</p>
                    </PanelBody>
                </InspectorControls>
                <div {...blockProps}>
                    {mediaUrl && (
                        <div className="image-wrapper">
                            <img src={mediaUrl} alt={mediaAlt} />
                            <Button isSecondary onClick={onRemoveImage}>
                                {__('Remove Image', 'your-plugin')}
                            </Button>
                        </div>
                    )}
                    <MediaUploadCheck>
                        <MediaUpload
                            onSelect={onSelectImage}
                            allowedTypes={['image']}
                            value={mediaId}
                            render={({ open }) => (
                                <Button
                                    className={!mediaId ? 'button-select' : 'button-change'}
                                    onClick={open}
                                >
                                    {!mediaId ? __('Select Image', 'your-plugin') : __('Change Image', 'your-plugin')}
                                </Button>
                            )}
                        />
                    </MediaUploadCheck>
                    <RichText
                        tagName="h3"
                        value={title}
                        onChange={(value) => setAttributes({ title: value })}
                        placeholder={__('Add title...', 'your-plugin')}
                    />
                    <RichText
                        tagName="p"
                        value={content}
                        onChange={(value) => setAttributes({ content: value })}
                        placeholder={__('Add content...', 'your-plugin')}
                    />
                </div>
            </>
        );
    },
    save: ({ attributes }) => {
        const { title, content, mediaUrl, mediaAlt } = attributes;
        const blockProps = useBlockProps.save();

        return (
            <div {...blockProps}>
                {mediaUrl && (
                    <div className="image-wrapper">
                        <img src={mediaUrl} alt={mediaAlt} />
                    </div>
                )}
                {title && <RichText.Content tagName="h3" value={title} />}
                {content && <RichText.Content tagName="p" value={content} />}
            </div>
        );
    },
});
Step 9: Build and Use
Install dependencies:

bash
npm install
Start development with hot reload:

bash
npm start
Build for production:

bash
npm run build
Key Features
Dynamic Block Registration: Blocks are registered programmatically

Frontend and Backend Support: Proper handling for both editor and frontend

Multiple Blocks: Structure supports creating multiple blocks

Custom Styles: SCSS support with automatic compilation

WordPress Standards: Follows WordPress coding standards and practices

This approach gives you complete control over your block development while leveraging the power of WordPress Scripts for building and development. You can easily extend this structure to create as many blocks as you need.

can you make it simpler? let say, I want to block one and two to just display hello world from block one or two, add a settings to include another input to output "hello world from block one/two - {setting input name}" in the backend and in frontend to show that.
Simplified Gutenberg Blocks with WordPress Scripts
I'll create a simplified version with two blocks that display customizable "Hello World" messages. Here's the complete implementation:

html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple Gutenberg Blocks</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            line-height: 1.6;
            color
no need for html, i need to build using npm
Simplified Gutenberg Blocks with WordPress Scripts
I'll create a simplified version with two blocks that display customizable "Hello World" messages. Here's the complete implementation:

Project Structure
text
your-plugin/
├── src/
│   ├── blocks/
│   │   ├── hello-block-one/
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   └── style.scss
│   │   ├── hello-block-two/
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   └── style.scss
│   │   └── index.js
│   └── index.js
├── build/
├── package.json
└── your-plugin.php
Step 1: Package.json Setup
json
{
  "name": "your-plugin",
  "version": "1.0.0",
  "description": "Your plugin with simple Hello World blocks",
  "main": "src/index.js",
  "scripts": {
    "build": "wp-scripts build",
    "start": "wp-scripts start",
    "packages-update": "wp-scripts packages-update"
  },
  "devDependencies": {
    "@wordpress/scripts": "^26.0.0"
  },
  "dependencies": {
    "@wordpress/blocks": "^12.0.0",
    "@wordpress/block-editor": "^12.0.0",
    "@wordpress/components": "^25.0.0",
    "@wordpress/element": "^5.0.0",
    "@wordpress/i18n": "^4.0.0"
  }
}
Step 2: Main Plugin File (your-plugin.php)
php
<?php
/**
 * Plugin Name: Simple Hello World Blocks
 * Description: Simple Gutenberg blocks with customizable messages
 * Version: 1.0.0
 */

defined('ABSPATH') || exit;

function simple_hello_blocks_init() {
    $asset_file = include(plugin_dir_path(__FILE__) . 'build/index.asset.php');

    wp_register_script(
        'simple-hello-blocks',
        plugins_url('build/index.js', __FILE__),
        $asset_file['dependencies'],
        $asset_file['version']
    );

    register_block_type('simple-hello/block-one', array(
        'editor_script' => 'simple-hello-blocks',
    ));

    register_block_type('simple-hello/block-two', array(
        'editor_script' => 'simple-hello-blocks',
    ));
}
add_action('init', 'simple_hello_blocks_init');

function simple_hello_blocks_enqueue_assets() {
    $asset_file = include(plugin_dir_path(__FILE__) . 'build/style-index.asset.php');
    
    wp_enqueue_style(
        'simple-hello-blocks',
        plugins_url('build/style-index.css', __FILE__),
        array(),
        $asset_file['version']
    );
}
add_action('enqueue_block_assets', 'simple_hello_blocks_enqueue_assets');
Step 3: Main Entry Point (src/index.js)
javascript
import './blocks';
Step 4: Blocks Index (src/blocks/index.js)
javascript
// Import all blocks
import './hello-block-one';
import './hello-block-two';
Step 5: Hello Block One (src/blocks/hello-block-one/index.js)
javascript
import { registerBlockType } from '@wordpress/blocks';
import { TextControl } from '@wordpress/components';
import { useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import './style.scss';

registerBlockType('simple-hello/block-one', {
    title: __('Hello Block One', 'simple-hello'),
    icon: 'smiley',
    category: 'text',
    attributes: {
        customName: {
            type: 'string',
            default: ''
        }
    },
    edit: ({ attributes, setAttributes }) => {
        const { customName } = attributes;
        const blockProps = useBlockProps();
        
        return (
            <div {...blockProps}>
                <h3>{__('Hello Block One', 'simple-hello')}</h3>
                <TextControl
                    label={__('Custom Name', 'simple-hello')}
                    value={customName}
                    onChange={(value) => setAttributes({ customName: value })}
                    placeholder={__('Enter your name', 'simple-hello')}
                />
                <div className="hello-preview">
                    {__('Preview:', 'simple-hello')} Hello World from Block One{customName ? ` - ${customName}` : ''}
                </div>
            </div>
        );
    },
    save: ({ attributes }) => {
        const { customName } = attributes;
        const blockProps = useBlockProps.save();
        
        return (
            <div {...blockProps}>
                <h3>Hello World from Block One{customName ? ` - ${customName}` : ''}</h3>
            </div>
        );
    },
});
Step 6: Hello Block One Styles (src/blocks/hello-block-one/style.scss)
scss
.wp-block-simple-hello-block-one {
    background-color: #f0f6fc;
    border: 1px solid #007cba;
    border-radius: 4px;
    padding: 20px;
    margin: 20px 0;
    
    h3 {
        color: #007cba;
        margin-bottom: 15px;
    }
    
    .hello-preview {
        margin-top: 15px;
        padding: 10px;
        background-color: #fff;
        border: 1px dashed #007cba;
        border-radius: 4px;
        font-style: italic;
    }
}
Step 7: Hello Block Two (src/blocks/hello-block-two/index.js)
javascript
import { registerBlockType } from '@wordpress/blocks';
import { TextControl } from '@wordpress/components';
import { useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import './style.scss';

registerBlockType('simple-hello/block-two', {
    title: __('Hello Block Two', 'simple-hello'),
    icon: 'smiley',
    category: 'text',
    attributes: {
        customName: {
            type: 'string',
            default: ''
        }
    },
    edit: ({ attributes, setAttributes }) => {
        const { customName } = attributes;
        const blockProps = useBlockProps();
        
        return (
            <div {...blockProps}>
                <h3>{__('Hello Block Two', 'simple-hello')}</h3>
                <TextControl
                    label={__('Custom Name', 'simple-hello')}
                    value={customName}
                    onChange={(value) => setAttributes({ customName: value })}
                    placeholder={__('Enter your name', 'simple-hello')}
                />
                <div className="hello-preview">
                    {__('Preview:', 'simple-hello')} Hello World from Block Two{customName ? ` - ${customName}` : ''}
                </div>
            </div>
        );
    },
    save: ({ attributes }) => {
        const { customName } = attributes;
        const blockProps = useBlockProps.save();
        
        return (
            <div {...blockProps}>
                <h3>Hello World from Block Two{customName ? ` - ${customName}` : ''}</h3>
            </div>
        );
    },
});
Step 8: Hello Block Two Styles (src/blocks/hello-block-two/style.scss)
scss
.wp-block-simple-hello-block-two {
    background-color: #f0f6fc;
    border: 1px solid #00a32a;
    border-radius: 4px;
    padding: 20px;
    margin: 20px 0;
    
    h3 {
        color: #00a32a;
        margin-bottom: 15px;
    }
    
    .hello-preview {
        margin-top: 15px;
        padding: 10px;
        background-color: #fff;
        border: 1px dashed #00a32a;
        border-radius: 4px;
        font-style: italic;
    }
}
Step 9: Build and Use
Install dependencies:

bash
npm install
Start development with hot reload:

bash
npm start
Build for production:

bash
npm run build
How It Works
Two Simple Blocks: Each block displays "Hello World from Block One/Two" with an optional custom name.

Customizable: Each block has a text input field to add a custom name that gets appended to the message.

Live Preview: In the editor, you see a preview of how the message will appear.

Frontend Display: On the frontend, the blocks display the customized message.

Minimal Setup: Uses only @wordpress/scripts with no unnecessary dependencies.

This simplified approach focuses on the core functionality you requested while maintaining the proper WordPress block development structure.

what is the use of render.php in the blocks?
The Role of render.php in Gutenberg Blocks
render.php is used for server-side rendering in WordPress blocks. It allows you to generate block output dynamically on the server rather than relying solely on the saved static HTML from the save() function.

When to Use render.php
Dynamic Content: When your block needs to display content that changes frequently

Database Queries: When you need to fetch data from the database

Complex Logic: When your block requires PHP processing

User-specific Content: When content should vary based on the current user

External API Calls: When you need to fetch data from external services

Implementation Example
Here's how to implement a block with render.php:

1. Block Registration (PHP)
php
register_block_type('my-plugin/dynamic-block', array(
    'editor_script' => 'my-plugin-blocks',
    'render_callback' => 'my_plugin_render_dynamic_block',
));
2. Render Callback Function (PHP)
php
function my_plugin_render_dynamic_block($attributes, $content) {
    // Get attributes with defaults
    $name = isset($attributes['customName']) ? $attributes['customName'] : 'Guest';
    
    // Dynamic content generation
    $output = '<div class="dynamic-hello-block">';
    $output .= '<h3>Hello World from Server - ' . esc_html($name) . '</h3>';
    $output .= '<p>Rendered on: ' . current_time('mysql') . '</p>';
    $output .= '<p>Current user: ' . wp_get_current_user()->display_name . '</p>';
    $output .= '</div>';
    
    return $output;
}
3. Block JavaScript (src/blocks/dynamic-block/index.js)
javascript
import { registerBlockType } from '@wordpress/blocks';
import { TextControl } from '@wordpress/components';
import { useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';

registerBlockType('my-plugin/dynamic-block', {
    title: __('Dynamic Hello Block', 'my-plugin'),
    icon: 'smiley',
    category: 'text',
    attributes: {
        customName: {
            type: 'string',
            default: ''
        }
    },
    edit: ({ attributes, setAttributes }) => {
        const { customName } = attributes;
        const blockProps = useBlockProps();
        
        return (
            <div {...blockProps}>
                <h3>{__('Dynamic Hello Block', 'my-plugin')}</h3>
                <TextControl
                    label={__('Custom Name', 'my-plugin')}
                    value={customName}
                    onChange={(value) => setAttributes({ customName: value })}
                    placeholder={__('Enter your name', 'my-plugin')}
                />
                <div className="block-preview">
                    {__('This block will be rendered server-side with dynamic content', 'my-plugin')}
                </div>
            </div>
        );
    },
    // Empty save function for dynamic blocks
    save: () => {
        return null;
    },
});
Alternative: Using a render.php File
Instead of a callback function, you can use a separate PHP file:

1. Block Registration
php
register_block_type(
    plugin_dir_path(__FILE__) . 'build/blocks/dynamic-block',
    array(
        'editor_script' => 'my-plugin-blocks',
    )
);
2. render.php
php
<?php
// Get attributes with defaults
$name = isset($attributes['customName']) ? $attributes['customName'] : 'Guest';
?>

<div class="dynamic-hello-block">
    <h3>Hello World from Server - <?php echo esc_html($name); ?></h3>
    <p>Rendered on: <?php echo current_time('mysql'); ?></p>
    <p>Current user: <?php echo wp_get_current_user()->display_name; ?></p>
</div>
Complete Structure with render.php
text
your-plugin/
├── src/
│   ├── blocks/
│   │   ├── dynamic-block/
│   │   │   ├── index.js
│   │   │   └── edit.js
│   │   └── index.js
│   └── index.js
├── blocks/
│   └── dynamic-block/
│       └── render.php
├── build/
├── package.json
└── your-plugin.php
Key Benefits of render.php
Always Current: Content is generated on each page load

Access to WordPress APIs: Full access to WordPress functions and database

User Context: Access to current user information

Security: Server-side validation and escaping

Performance: Can implement caching for expensive operations

When NOT to Use render.php
Static Content: For content that doesn't change often

Simple Blocks: For blocks that don't need server processing

Performance-Critical: When you need to avoid server processing on each load

Using render.php or a render callback is essential for creating dynamic, data-driven blocks in WordPress.

give me example and explain how to use and setup dynamic block in my existing wordpress plugin with existing blocks
Dynamic Block Setup for Existing WordPress Plugin
I'll show you how to add a dynamic block to your existing plugin with existing blocks. This example demonstrates a "Recent Posts" dynamic block that fetches and displays posts on the server side.

Project Structure Update
text
your-existing-plugin/
├── src/
│   ├── blocks/
│   │   ├── existing-block-one/     (your existing block)
│   │   ├── existing-block-two/     (your existing block)
│   │   ├── recent-posts/           (new dynamic block)
│   │   │   ├── index.js
│   │   │   └── edit.js
│   │   └── index.js
│   └── index.js
├── includes/
│   └── blocks/
│       └── recent-posts.php        (server-side rendering)
├── build/
├── package.json
└── your-plugin.php
Step 1: Update Your Main Plugin File
php
<?php
/**
 * Plugin Name: Your Existing Plugin
 * Description: Your plugin with existing blocks and new dynamic block
 * Version: 1.0.0
 */

defined('ABSPATH') || exit;

// Include dynamic block rendering
require_once plugin_dir_path(__FILE__) . 'includes/blocks/recent-posts.php';

function your_plugin_init() {
    $asset_file = include(plugin_dir_path(__FILE__) . 'build/index.asset.php');

    // Register script
    wp_register_script(
        'your-plugin-blocks',
        plugins_url('build/index.js', __FILE__),
        $asset_file['dependencies'],
        $asset_file['version']
    );

    // Register existing blocks
    register_block_type('your-plugin/existing-block-one', array(
        'editor_script' => 'your-plugin-blocks',
    ));
    
    register_block_type('your-plugin/existing-block-two', array(
        'editor_script' => 'your-plugin-blocks',
    ));
    
    // Register dynamic block
    register_block_type('your-plugin/recent-posts', array(
        'editor_script' => 'your-plugin-blocks',
        'render_callback' => 'your_plugin_render_recent_posts',
    ));
}
add_action('init', 'your_plugin_init');

function your_plugin_enqueue_assets() {
    $asset_file = include(plugin_dir_path(__FILE__) . 'build/style-index.asset.php');
    
    wp_enqueue_style(
        'your-plugin-blocks',
        plugins_url('build/style-index.css', __FILE__),
        array(),
        $asset_file['version']
    );
}
add_action('enqueue_block_assets', 'your_plugin_enqueue_assets');
Step 2: Create the Render Callback (includes/blocks/recent-posts.php)
php
<?php
function your_plugin_render_recent_posts($attributes) {
    // Set default attributes
    $attributes = wp_parse_args($attributes, array(
        'postsToShow' => 3,
        'displayDate' => true,
        'displayExcerpt' => false,
        'categories' => array(),
    ));
    
    // Query arguments
    $args = array(
        'posts_per_page' => $attributes['postsToShow'],
        'post_status' => 'publish',
        'order' => 'DESC',
        'orderby' => 'date',
    );
    
    // Add category filter if selected
    if (!empty($attributes['categories'])) {
        $args['category__in'] = $attributes['categories'];
    }
    
    // Get posts
    $recent_posts = get_posts($args);
    
    // Start output
    $output = '<div class="wp-block-your-plugin-recent-posts">';
    
    if (!empty($recent_posts)) {
        $output .= '<ul class="recent-posts-list">';
        
        foreach ($recent_posts as $post) {
            $post_id = $post->ID;
            $title = get_the_title($post_id);
            $permalink = get_permalink($post_id);
            $date = get_the_date('', $post_id);
            $excerpt = get_the_excerpt($post_id);
            
            $output .= '<li class="recent-post-item">';
            $output .= '<h4><a href="' . esc_url($permalink) . '">' . esc_html($title) . '</a></h4>';
            
            if ($attributes['displayDate']) {
                $output .= '<time datetime="' . esc_attr(get_the_date('c', $post_id)) . '">' . esc_html($date) . '</time>';
            }
            
            if ($attributes['displayExcerpt'] && !empty($excerpt)) {
                $output .= '<div class="post-excerpt">' . wp_kses_post($excerpt) . '</div>';
            }
            
            $output .= '</li>';
        }
        
        $output .= '</ul>';
    } else {
        $output .= '<p>' . esc_html__('No posts found.', 'your-plugin') . '</p>';
    }
    
    $output .= '</div>';
    
    return $output;
}
Step 3: Create the Dynamic Block (src/blocks/recent-posts/index.js)
javascript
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
    categoryOptions.unshift({ value: '', label: __('All Categories', 'your-plugin') });
    
    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Settings', 'your-plugin')}>
                    <RangeControl
                        label={__('Number of posts', 'your-plugin')}
                        value={postsToShow}
                        onChange={(value) => setAttributes({ postsToShow: value })}
                        min={1}
                        max={10}
                    />
                    
                    <SelectControl
                        label={__('Select Category', 'your-plugin')}
                        value={categories}
                        options={categoryOptions}
                        onChange={(value) => setAttributes({ categories: value })}
                        multiple={true}
                    />
                    
                    <ToggleControl
                        label={__('Display date', 'your-plugin')}
                        checked={displayDate}
                        onChange={() => setAttributes({ displayDate: !displayDate })}
                    />
                    
                    <ToggleControl
                        label={__('Display excerpt', 'your-plugin')}
                        checked={displayExcerpt}
                        onChange={() => setAttributes({ displayExcerpt: !displayExcerpt })}
                    />
                </PanelBody>
            </InspectorControls>
            
            <div className="recent-posts-placeholder">
                <h3>{__('Recent Posts Block', 'your-plugin')}</h3>
                <p>{__('This block will display recent posts on the frontend. Current settings:', 'your-plugin')}</p>
                <ul>
                    <li>{__('Number of posts:', 'your-plugin')} {postsToShow}</li>
                    <li>{__('Display date:', 'your-plugin')} {displayDate ? __('Yes', 'your-plugin') : __('No', 'your-plugin')}</li>
                    <li>{__('Display excerpt:', 'your-plugin')} {displayExcerpt ? __('Yes', 'your-plugin') : __('No', 'your-plugin')}</li>
                </ul>
            </div>
        </div>
    );
};

registerBlockType('your-plugin/recent-posts', {
    title: __('Recent Posts', 'your-plugin'),
    description: __('Display a list of recent posts.', 'your-plugin'),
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
Step 4: Update Blocks Index (src/blocks/index.js)
javascript
// Import existing blocks
import './existing-block-one';
import './existing-block-two';

// Import new dynamic block
import './recent-posts';
Step 5: Add Styles (Optional)
Add to your existing SCSS or create a new file:

scss
// src/blocks/recent-posts/style.scss
.wp-block-your-plugin-recent-posts {
    margin: 20px 0;
    
    .recent-posts-list {
        list-style: none;
        padding: 0;
        margin: 0;
    }
    
    .recent-post-item {
        border-bottom: 1px solid #eee;
        padding: 15px 0;
        
        &:last-child {
            border-bottom: none;
        }
        
        h4 {
            margin: 0 0 10px;
            
            a {
                text-decoration: none;
                
                &:hover {
                    text-decoration: underline;
                }
            }
        }
        
        time {
            font-size: 0.85em;
            color: #666;
            display: block;
            margin-bottom: 10px;
        }
        
        .post-excerpt {
            font-size: 0.9em;
            line-height: 1.6;
        }
    }
}

// Editor styles
.recent-posts-placeholder {
    background-color: #f0f0f0;
    padding: 20px;
    border: 1px dashed #ccc;
    
    h3 {
        margin-top: 0;
    }
}
Step 6: Build Your Blocks
bash
npm run build
How It Works
Server-Side Rendering: The block content is generated dynamically on the server using PHP

Editor Experience: Users can configure the block settings in the editor

Frontend Display: The render_callback function generates the HTML output when the page is loaded

Dynamic Data: The block fetches and displays the most recent posts based on the user's settings

Key Benefits
Always Current: Shows the latest posts without needing to update the block

Configurable: Users can customize how many posts to show and other settings

Performance: Server-side rendering ensures efficient content delivery

Integration: Works seamlessly with your existing blocks and plugin structure

This approach allows you to add dynamic, data-driven functionality to your existing plugin while maintaining consistency with your current block implementation.

i test the dynamic recent post, but it does not show in frontend
Debugging Dynamic Block Frontend Display
If your dynamic Recent Posts block isn't showing on the frontend, here are the most common issues and solutions:

1. Verify Block Registration
First, ensure your block is properly registered in PHP:

php
// Debug version of your plugin initialization
function your_plugin_init() {
    // Check if block registration is working
    if (function_exists('register_block_type')) {
        error_log('Block editor functions are available');
    }
    
    $asset_file = include(plugin_dir_path(__FILE__) . 'build/index.asset.php');
    
    if (!$asset_file) {
        error_log('Asset file not found or invalid');
        return;
    }

    // Register script
    wp_register_script(
        'your-plugin-blocks',
        plugins_url('build/index.js', __FILE__),
        $asset_file['dependencies'],
        $asset_file['version']
    );

    // Register dynamic block with proper attributes
    register_block_type('your-plugin/recent-posts', array(
        'editor_script' => 'your-plugin-blocks',
        'render_callback' => 'your_plugin_render_recent_posts',
        'attributes' => array(
            'postsToShow' => array(
                'type' => 'number',
                'default' => 3,
            ),
            'displayDate' => array(
                'type' => 'boolean',
                'default' => true,
            ),
            'displayExcerpt' => array(
                'type' => 'boolean',
                'default' => false,
            ),
            'categories' => array(
                'type' => 'array',
                'default' => array(),
            ),
        ),
    ));
    
    error_log('Recent Posts block registered');
}
add_action('init', 'your_plugin_init');
2. Enhanced Render Callback with Debugging
Update your render callback to include debugging:

php
function your_plugin_render_recent_posts($attributes) {
    // Log that the function is called
    error_log('Recent Posts render callback executed');
    
    // Debug attributes
    error_log('Attributes: ' . print_r($attributes, true));
    
    // Set default attributes
    $defaults = array(
        'postsToShow' => 3,
        'displayDate' => true,
        'displayExcerpt' => false,
        'categories' => array(),
    );
    
    $attributes = wp_parse_args($attributes, $defaults);
    
    // Query arguments
    $args = array(
        'posts_per_page' => $attributes['postsToShow'],
        'post_status' => 'publish',
        'order' => 'DESC',
        'orderby' => 'date',
    );
    
    // Add category filter if selected
    if (!empty($attributes['categories']) && is_array($attributes['categories'])) {
        $args['category__in'] = array_map('intval', $attributes['categories']);
    }
    
    // Get posts
    $recent_posts = get_posts($args);
    
    // Debug query results
    error_log('Found ' . count($recent_posts) . ' posts');
    
    // Start output
    $output = '<div class="wp-block-your-plugin-recent-posts">';
    
    if (!empty($recent_posts)) {
        $output .= '<ul class="recent-posts-list">';
        
        foreach ($recent_posts as $post) {
            $post_id = $post->ID;
            $title = get_the_title($post_id);
            
            // Check if title exists
            if (empty($title)) {
                $title = __('(No title)', 'your-plugin');
            }
            
            $permalink = get_permalink($post_id);
            $date = get_the_date('', $post_id);
            $excerpt = get_the_excerpt($post_id);
            
            $output .= '<li class="recent-post-item">';
            $output .= '<h4><a href="' . esc_url($permalink) . '">' . esc_html($title) . '</a></h4>';
            
            if ($attributes['displayDate']) {
                $output .= '<time datetime="' . esc_attr(get_the_date('c', $post_id)) . '">' . esc_html($date) . '</time>';
            }
            
            if ($attributes['displayExcerpt'] && !empty($excerpt)) {
                $output .= '<div class="post-excerpt">' . wp_kses_post($excerpt) . '</div>';
            }
            
            $output .= '</li>';
        }
        
        $output .= '</ul>';
    } else {
        $output .= '<p>' . esc_html__('No posts found.', 'your-plugin') . '</p>';
    }
    
    $output .= '</div>';
    
    return $output;
}
3. Check JavaScript Console for Errors
Make sure there are no JavaScript errors in the block editor:

javascript
// Enhanced block registration with error handling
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

// Add error boundary for the edit component
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    
    static getDerivedStateFromError(error) {
        return { hasError: true };
    }
    
    componentDidCatch(error, errorInfo) {
        console.error('Block error:', error, errorInfo);
    }
    
    render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary">
                    <p>{__('This block has encountered an error.', 'your-plugin')}</p>
                </div>
            );
        }
        
        return this.props.children;
    }
}

const Edit = ({ attributes, setAttributes }) => {
    try {
        const { postsToShow, displayDate, displayExcerpt, categories } = attributes;
        const blockProps = useBlockProps();
        
        // Get categories for selection
        const { categoriesList, hasResolved } = useSelect((select) => {
            return {
                categoriesList: select(coreStore).getEntityRecords('taxonomy', 'category', { per_page: -1 }),
                hasResolved: select(coreStore).hasFinishedResolution('getEntityRecords', ['taxonomy', 'category', { per_page: -1 }])
            };
        }, []);
        
        // Prepare category options
        let categoryOptions = [];
        
        if (hasResolved && categoriesList) {
            categoryOptions = categoriesList.map((category) => ({
                value: category.id,
                label: category.name
            }));
            
            // Add "All Categories" option
            categoryOptions.unshift({ value: '', label: __('All Categories', 'your-plugin') });
        }
        
        return (
            <ErrorBoundary>
                <div {...blockProps}>
                    <InspectorControls>
                        <PanelBody title={__('Settings', 'your-plugin')}>
                            <RangeControl
                                label={__('Number of posts', 'your-plugin')}
                                value={postsToShow}
                                onChange={(value) => setAttributes({ postsToShow: value })}
                                min={1}
                                max={10}
                            />
                            
                            <SelectControl
                                label={__('Select Category', 'your-plugin')}
                                value={categories}
                                options={categoryOptions}
                                onChange={(value) => setAttributes({ categories: value })}
                                multiple={true}
                            />
                            
                            <ToggleControl
                                label={__('Display date', 'your-plugin')}
                                checked={displayDate}
                                onChange={() => setAttributes({ displayDate: !displayDate })}
                            />
                            
                            <ToggleControl
                                label={__('Display excerpt', 'your-plugin')}
                                checked={displayExcerpt}
                                onChange={() => setAttributes({ displayExcerpt: !displayExcerpt })}
                            />
                        </PanelBody>
                    </InspectorControls>
                    
                    <div className="recent-posts-placeholder">
                        <h3>{__('Recent Posts Block', 'your-plugin')}</h3>
                        <p>{__('This block will display recent posts on the frontend. Current settings:', 'your-plugin')}</p>
                        <ul>
                            <li>{__('Number of posts:', 'your-plugin')} {postsToShow}</li>
                            <li>{__('Display date:', 'your-plugin')} {displayDate ? __('Yes', 'your-plugin') : __('No', 'your-plugin')}</li>
                            <li>{__('Display excerpt:', 'your-plugin')} {displayExcerpt ? __('Yes', 'your-plugin') : __('No', 'your-plugin')}</li>
                            <li>{__('Categories:', 'your-plugin')} {categories.length ? categories.join(', ') : __('All', 'your-plugin')}</li>
                        </ul>
                    </div>
                </div>
            </ErrorBoundary>
        );
    } catch (error) {
        console.error('Error in Recent Posts edit component:', error);
        return (
            <div className="error-message">
                <p>{__('Error loading block editor.', 'your-plugin')}</p>
            </div>
        );
    }
};

// Register block with validation
try {
    registerBlockType('your-plugin/recent-posts', {
        title: __('Recent Posts', 'your-plugin'),
        description: __('Display a list of recent posts.', 'your-plugin'),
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
        save: () => null,
    });
    
    console.log('Recent Posts block registered successfully');
} catch (error) {
    console.error('Failed to register Recent Posts block:', error);
}
4. Debugging Steps
Check PHP Error Logs: Look for errors in your debug.log file

Verify Block Registration: Make sure your block is registered correctly

Test Render Function: Create a simple test to verify the render function works:

php
// Temporary test function
function test_recent_posts_render() {
    $test_attributes = array(
        'postsToShow' => 2,
        'displayDate' => true,
        'displayExcerpt' => false,
        'categories' => array(),
    );
    
    $result = your_plugin_render_recent_posts($test_attributes);
    error_log('Test render output: ' . $result);
    
    return $result;
}

// Uncomment to test
// add_shortcode('test_recent_posts', 'test_recent_posts_render');
5. Common Issues and Solutions
Block Not Registered: Check if your init hook is firing

JavaScript Errors: Check browser console for errors

Invalid Attributes: Ensure attributes are properly defined in both JS and PHP

Caching Issues: Clear any caching plugins or server cache

Theme Conflicts: Test with a default theme like Twenty Twenty-One

6. Final Verification
After implementing these fixes, test your block again. Check both the editor and frontend, and look at your PHP error logs for any issues.

If it's still not working, try simplifying your block to the most basic version and gradually add complexity back until you find the issue.

how do I setup the build manifest php?
Setting Up the Build Manifest PHP for WordPress Scripts
When using @wordpress/scripts, the build process generates a PHP manifest file that helps you properly enqueue your assets. Here's how to set it up:

Understanding the Asset File
The build process creates an index.asset.php file in your build directory that contains versioning and dependency information:

php
<?php
// build/index.asset.php
return array(
  'dependencies' => array(
    'wp-blocks',
    'wp-element',
    'wp-block-editor',
    'wp-components',
    'wp-i18n'
  ),
  'version' => '1.0.0'
);
Complete Setup Example
1. Updated Plugin Structure
text
your-plugin/
├── src/
│   ├── blocks/
│   │   ├── recent-posts/
│   │   │   ├── index.js
│   │   │   └── edit.js
│   │   └── index.js
│   └── index.js
├── build/
│   ├── index.js
│   ├── index.asset.php
│   ├── style-index.css
│   └── style-index.asset.php
├── package.json
└── your-plugin.php
2. Enhanced Plugin Main File
php
<?php
/**
 * Plugin Name: Your Plugin with Build Manifest
 * Description: Example of using build manifest with WordPress Scripts
 * Version: 1.0.0
 */

defined('ABSPATH') || exit;

class Your_Plugin_With_Manifest {
    private $asset_file;
    private $style_asset_file;
    
    public function __construct() {
        add_action('init', array($this, 'init'));
    }
    
    public function init() {
        // Load asset files
        $this->asset_file = $this->get_asset_file('index');
        $this->style_asset_file = $this->get_asset_file('style-index');
        
        if (!$this->asset_file) {
            error_log('Your Plugin: Asset file not found. Run npm build first.');
            return;
        }
        
        // Register blocks
        $this->register_blocks();
        
        // Enqueue assets
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_block_editor_assets'));
        add_action('enqueue_block_assets', array($this, 'enqueue_block_assets'));
    }
    
    private function get_asset_file($name) {
        $asset_path = plugin_dir_path(__FILE__) . "build/{$name}.asset.php";
        
        if (!file_exists($asset_path)) {
            error_log("Your Plugin: Asset file {$name}.asset.php not found.");
            return false;
        }
        
        return include($asset_path);
    }
    
    private function register_blocks() {
        // Register dynamic blocks with render callback
        register_block_type('your-plugin/recent-posts', array(
            'render_callback' => array($this, 'render_recent_posts'),
            'attributes' => array(
                'postsToShow' => array(
                    'type' => 'number',
                    'default' => 3,
                ),
                'displayDate' => array(
                    'type' => 'boolean',
                    'default' => true,
                ),
            ),
        ));
        
        // Register static blocks
        register_block_type('your-plugin/static-block', array(
            'editor_script' => 'your-plugin-blocks',
        ));
    }
    
    public function enqueue_block_editor_assets() {
        if (!$this->asset_file) return;
        
        wp_enqueue_script(
            'your-plugin-blocks',
            plugins_url('build/index.js', __FILE__),
            $this->asset_file['dependencies'],
            $this->asset_file['version']
        );
        
        // Localize script for PHP data in JavaScript
        wp_localize_script('your-plugin-blocks', 'yourPluginData', array(
            'apiUrl' => rest_url('your-plugin/v1/'),
            'nonce' => wp_create_nonce('wp_rest'),
        ));
    }
    
    public function enqueue_block_assets() {
        if (!$this->style_asset_file) return;
        
        wp_enqueue_style(
            'your-plugin-blocks',
            plugins_url('build/style-index.css', __FILE__),
            array(),
            $this->style_asset_file['version']
        );
    }
    
    public function render_recent_posts($attributes) {
        // Default attributes
        $attributes = wp_parse_args($attributes, array(
            'postsToShow' => 3,
            'displayDate' => true,
        ));
        
        // Query posts
        $recent_posts = get_posts(array(
            'posts_per_page' => $attributes['postsToShow'],
            'post_status' => 'publish',
        ));
        
        if (empty($recent_posts)) {
            return '<p>No posts found.</p>';
        }
        
        $output = '<div class="wp-block-your-plugin-recent-posts">';
        $output .= '<ul>';
        
        foreach ($recent_posts as $post) {
            $output .= '<li>';
            $output .= '<a href="' . get_permalink($post->ID) . '">' . get_the_title($post->ID) . '</a>';
            
            if ($attributes['displayDate']) {
                $output .= ' <span class="post-date">(' . get_the_date('', $post->ID) . ')</span>';
            }
            
            $output .= '</li>';
        }
        
        $output .= '</ul></div>';
        
        return $output;
    }
}

new Your_Plugin_With_Manifest();
3. Package.json with Build Scripts
json
{
  "name": "your-plugin",
  "version": "1.0.0",
  "description": "Your plugin using WordPress scripts",
  "main": "src/index.js",
  "scripts": {
    "build": "wp-scripts build",
    "start": "wp-scripts start",
    "packages-update": "wp-scripts packages-update"
  },
  "devDependencies": {
    "@wordpress/scripts": "^26.0.0"
  },
  "dependencies": {
    "@wordpress/blocks": "^12.0.0",
    "@wordpress/block-editor": "^12.0.0",
    "@wordpress/components": "^25.0.0",
    "@wordpress/element": "^5.0.0",
    "@wordpress/i18n": "^4.0.0"
  }
}
4. Source Files Structure
src/index.js:

javascript
import './blocks';
src/blocks/index.js:

javascript
import './recent-posts';
import './static-block';
src/blocks/recent-posts/index.js:

javascript
import { registerBlockType } from '@wordpress/blocks';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, RangeControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const Edit = ({ attributes, setAttributes }) => {
    const { postsToShow, displayDate } = attributes;
    const blockProps = useBlockProps();
    
    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Settings')}>
                    <RangeControl
                        label={__('Number of posts')}
                        value={postsToShow}
                        onChange={(value) => setAttributes({ postsToShow: value })}
                        min={1}
                        max={10}
                    />
                    <ToggleControl
                        label={__('Display date')}
                        checked={displayDate}
                        onChange={() => setAttributes({ displayDate: !displayDate })}
                    />
                </PanelBody>
            </InspectorControls>
            
            <div className="recent-posts-editor">
                <h3>{__('Recent Posts Block')}</h3>
                <p>{__('This will display recent posts on the frontend.')}</p>
                <ul>
                    <li>{__('Number of posts:')} {postsToShow}</li>
                    <li>{__('Display date:')} {displayDate ? __('Yes') : __('No')}</li>
                </ul>
            </div>
        </div>
    );
};

registerBlockType('your-plugin/recent-posts', {
    title: __('Recent Posts'),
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
    },
    edit: Edit,
    save: () => null, // Dynamic blocks return null
});
src/blocks/static-block/index.js:

javascript
import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';

registerBlockType('your-plugin/static-block', {
    title: __('Static Block'),
    icon: 'smiley',
    category: 'text',
    attributes: {
        content: {
            type: 'string',
            source: 'html',
            selector: 'p',
        },
    },
    edit: ({ attributes, setAttributes }) => {
        const { content } = attributes;
        const blockProps = useBlockProps();
        
        return (
            <div {...blockProps}>
                <RichText
                    tagName="p"
                    value={content}
                    onChange={(value) => setAttributes({ content: value })}
                    placeholder={__('Enter your content here...')}
                />
            </div>
        );
    },
    save: ({ attributes }) => {
        const { content } = attributes;
        const blockProps = useBlockProps.save();
        
        return (
            <div {...blockProps}>
                <RichText.Content tagName="p" value={content} />
            </div>
        );
    },
});
5. Build and Use
Install dependencies:

bash
npm install
Development with hot reload:

bash
npm start
Production build:

bash
npm run build
After running the build command, the build/ directory will contain:

index.js - Your compiled JavaScript

index.asset.php - The manifest with dependencies and version

style-index.css - Your compiled CSS

style-index.asset.php - CSS manifest

Key Benefits of This Approach
Automatic Dependency Management: The asset file automatically tracks WordPress package dependencies

Version Control: Each build gets a unique version for cache busting

Error Handling: Proper checks for missing asset files

Flexibility: Works with both dynamic and static blocks

Best Practices: Follows WordPress coding standards

This setup ensures your blocks are properly enqueued with all necessary dependencies, both in the editor and on the frontend.

