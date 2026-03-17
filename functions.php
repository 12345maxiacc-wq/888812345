<?php
/**
 * Calculation Tools Nest functions and definitions.
 *
 * @package Calculation_Tools_Nest
 */

/**
 * Theme setup.
 */
function calculation_tools_nest_setup() {
    // Add support for title tag
    add_theme_support('title-tag');

    // Add support for post thumbnails
    add_theme_support('post-thumbnails');

    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'calculation-tools-nest'),
    ));
}
add_action('after_setup_theme', 'calculation_tools_nest_setup');

/**
 * Enqueue scripts and styles.
 */
function calculation_tools_nest_scripts() {
    // Enqueue main stylesheet
    wp_enqueue_style('calculation-tools-nest-style', get_stylesheet_uri());

    // Enqueue React app scripts
    wp_enqueue_script('calculation-tools-nest-react', get_template_directory_uri() . '/omnitools-assets/assets/index-[hash].js', array(), null, true);

    // Localize script to pass settings to React
    wp_localize_script('calculation-tools-nest-react', 'calculationToolsNestSettings', array(
        'headerLogo' => get_theme_mod('header_logo'),
        'headerSiteName' => get_theme_mod('header_site_name'),
        'headerTagline' => get_theme_mod('header_tagline'),
        'primaryBgColor' => get_theme_mod('primary_bg_color'),
        'headerTextColor' => get_theme_mod('header_text_color'),
        // Add more settings as needed
    ));
}
add_action('wp_enqueue_scripts', 'calculation_tools_nest_scripts');

/**
 * Customize register.
 */
function calculation_tools_nest_customize_register($wp_customize) {
    // Add settings and controls for the customizer here
    $wp_customize->add_setting('header_logo', array('sanitize_callback' => 'esc_url_raw'));
    $wp_customize->add_control(new WP_Customize_Image_Control($wp_customize, 'header_logo', array(
        'label' => __('Header Logo', 'calculation-tools-nest'),
        'section' => 'title_tagline',
        'settings' => 'header_logo',
    )));

    // Add more settings and controls as needed
}
add_action('customize_register', 'calculation_tools_nest_customize_register');
?>