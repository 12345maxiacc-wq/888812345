<?php
/**
 * The main template file for the Calculation Tools Nest theme.
 *
 * This file is responsible for rendering the initial HTML structure
 * and loading the React application.
 */

get_header(); ?>

<div id="root"></div>

<?php
// Enqueue the built React application and styles
function enqueue_react_app() {
    wp_enqueue_script('calculation-tools-nest-js', get_template_directory_uri() . '/omnitools-assets/assets/index-[hash].js', array(), null, true);
    wp_enqueue_style('calculation-tools-nest-css', get_template_directory_uri() . '/omnitools-assets/assets/index-[hash].css', array(), null);
}
add_action('wp_enqueue_scripts', 'enqueue_react_app');

get_footer();