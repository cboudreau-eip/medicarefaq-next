/**
 * Every custom PostHog event this site sends, with its properties.
 * `captureEvent` adds page_url, page_path and page_hostname to each.
 */
export interface AnalyticsEventMap {
  /** Once per full page load. SPA navigations are `$pageview`. */
  page_viewed: Record<string, never>;

  zip_popup_opened: { zip_button_id: string };
  /** ZIP modal form submitted, just before the redirect to demographics. */
  zip_code_submitted: {
    zip_button_id: string;
    funnel_name: "organic_site";
    form_name: "zipcode-form";
  };

  /** Lead funnel step completed. On this site only step 1 (ZIP) exists. */
  form_submitted: {
    funnel_name: "medicare_lead_funnel";
    funnel_step: "step_1_zip";
    form_name: "zipcode-form";
  };

  /** A tracked CTA opened the ZIP modal (`ctaName` prop on ZipFormModal). */
  organic_cta_clicked: {
    cta_name: string;
    click_id: string;
  };

  /** Header phone number clicked. */
  phone_number_clicked: {
    phone_location: "header";
    phone_number: string;
    click_url: string;
  };
}

export type AnalyticsEventName = keyof AnalyticsEventMap;
