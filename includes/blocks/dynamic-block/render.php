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