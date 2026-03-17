// This file contains TypeScript type definitions for the project, ensuring type safety across components.

declare global {
    interface CalculationToolsNestSettings {
        header_logo: string;
        header_site_name: string;
        header_tagline: string;
        primary_bg_color: string;
        header_text_color: string;
        show_search: boolean;
        ad_header_top: string;
        ad_header_bottom: string;
        hero_bg_color: string;
        hero_text_color: string;
        hero_pre_line: string;
        hero_h1: string;
        hero_h2: string;
        hero_h3: string;
        hero_button_bg: string;
        hero_button_text: string;
        hero_btn1_enable: boolean;
        hero_btn1_text: string;
        hero_btn1_emoji: string;
        hero_btn1_link: string;
        // Add similar definitions for buttons 2-5
        tools_count: number;
        hide_tools_view_all: boolean;
        // Add definitions for tools 1-50
        ad_tools_between: string;
        blog_category_filter: string;
        blog_page_link: string;
        blog_view_all_text: string;
        show_related_posts: boolean;
        ad_blog_end: string;
        sidebar_enabled: boolean;
        sidebar_width: number;
        // Add definitions for sidebar items 1-5
        ad_sidebar_bottom: string;
        ad_post_middle: string;
        ad_post_end: string;
    }

    interface Window {
        calculationToolsNestSettings: CalculationToolsNestSettings;
    }
}

export {};