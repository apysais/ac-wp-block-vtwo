<?php
/**
 * Plugin Name: AC WP Block - Demo Version Two
 * Plugin URI: acasilum
 * Description: WP Block Demo Version Two
 * Version: 1.0.0
 * Author: ACasilum
 * Author URI: https://acasilum.com
 * Text Domain: ac-wp-block-demo-v2
 * Domain Path: /languages
 * Requires at least: 6.0
 * Tested up to: 6.6
 * WC requires at least: 8.0
 * WC tested up to: 10.0
 * Requires PHP: 8.0
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Network: false
 */

defined('ABSPATH') || exit;

require_once plugin_dir_path(__FILE__) . 'includes/blocks/dynamic-block/render.php';

class MyCustomBlocks {
    public function __construct() {
        add_action('init', array($this, 'init'));
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_block_editor_assets'));
    }

    public function init_dynamic_blocks()
    {
        $asset_file = include(plugin_dir_path(__FILE__) . 'build/index.asset.php');

        // Register the editor script first
        wp_register_script(
            'ac-wp-block-demo-v2-editor',
            plugins_url('build/index.js', __FILE__),
            $asset_file['dependencies'],
            $asset_file['version']
        );

        // Register the block type
        register_block_type(
            'ac-wp-block-demo-v2/dynamic-blocks',
            [
                'editor_script' => 'ac-wp-block-demo-v2-editor',
                'editor_style' => 'ac-wp-block-demo-v2-editor-style',
                'style' => 'ac-wp-block-demo-v2-style',
                'render_callback' => 'your_plugin_render_recent_posts',
                'attributes' => [
                    'postsToShow' => [
                        'type' => 'number',
                        'default' => 3
                    ],
                    'displayDate' => [
                        'type' => 'boolean',
                        'default' => true
                    ],
                    'displayExcerpt' => [
                        'type' => 'boolean',
                        'default' => false
                    ],
                    'categories' => [
                        'type' => 'array',
                        'default' => []
                    ]
                ]
            ]
        );

        // Register styles
        wp_register_style(
            'ac-wp-block-demo-v2-editor-style',
            plugins_url('build/index.css', __FILE__),
            array('wp-edit-blocks'),
            $asset_file['version']
        );

        wp_register_style(
            'ac-wp-block-demo-v2-style',
            plugins_url('build/style-index.css', __FILE__),
            array(),
            $asset_file['version']
        );
    }

    public function init() {
        // Register block styles and scripts if needed
        $this->init_dynamic_blocks();
    }

    public function enqueue_block_editor_assets() {
        // Assets are now registered in init_dynamic_blocks method
        // This method can be removed or used for additional editor-only assets
    }
}

new MyCustomBlocks();

