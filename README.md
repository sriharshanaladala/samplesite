# Adobe Target Practice Website

This is a simple website designed for practicing Adobe Target certification concepts.

## Features

- **Multiple Pages**: Home, Products, About, and Contact pages
- **Targetable Elements**: Various sections marked with IDs for easy targeting
- **Interactive Components**: Forms, buttons, filters, and more
- **Responsive Design**: Works on desktop and mobile devices

## Pages Overview

### Home Page (index.html)
- Hero section with CTA button
- Features section (mbox wrapper included)
- Product recommendations
- Newsletter signup

### Products Page (products.html)
- Product filtering system
- Product grid with multiple categories
- Special offer banner
- Product badges (New, Sale, Popular)

### About Page (about.html)
- Company story
- Mission statement
- Values section
- Team introduction

### Contact Page (contact.html)
- Contact form
- Contact information
- Support options

## Adobe Target Integration

### Getting Started

1. **Set up Adobe Target Account**
   - Sign up for Adobe Target or use your organization's account
   - Create a new property in Adobe Launch

2. **Update the at.js Reference**
   - Replace `PLACEHOLDER` in all HTML files with your Adobe Launch Property ID
   - Find this in each page's `<head>` section:
   ```html
   <script src="https://assets.adobedtm.com/launch-PLACEHOLDER.js" async></script>
   ```

3. **Launch the Website**
   - Open XAMPP Control Panel
   - Start Apache server
   - Access the site at: `http://localhost/Targetsample_project/`

## Practice Scenarios

### A/B Testing Ideas

1. **Hero Section Test**
   - Test different headlines on the home page
   - Target element: `#hero-section`

2. **CTA Button Test**
   - Test button colors, text, or positions
   - Target element: `.cta-button` or `#hero-cta`

3. **Product Display Test**
   - Test different product layouts or pricing displays
   - Target element: `.product-grid`

4. **Newsletter Signup Test**
   - Test form placement or copy
   - Target element: `#newsletter-section`

### Experience Targeting (XT) Ideas

1. **Personalize by location**
   - Show different content based on geographic location
   
2. **Returning visitors**
   - Create special offers for returning customers
   
3. **Mobile vs Desktop**
   - Optimize experiences for different devices

### Multivariate Testing (MVT)

Test combinations of:
- Hero headline + Hero image + CTA button
- Product layout + Filter position + Offer banner

### Recommendations

- Test product recommendations on the home page
- Target element: `#recommendations`

## Key Targetable Elements

| Element ID | Location | Use Case |
|-----------|----------|----------|
| `#hero-section` | Home page | Hero content testing |
| `#hero-cta` | Home page | CTA button testing |
| `#recommendations` | Home page | Product recommendations |
| `#newsletter-section` | Home page | Newsletter form testing |
| `#product-filters` | Products page | Filter display testing |
| `#special-offer` | Products page | Promotional banner testing |
| `#mission-statement` | About page | Mission content testing |
| `#team-intro` | About page | Team section testing |
| `#contact-form` | Contact page | Form layout testing |
| `#contact-details` | Contact page | Contact info testing |
| `#support-options` | Contact page | Support options testing |

## Tips for Adobe Target Practice

1. **Start Simple**: Begin with basic A/B tests before moving to complex scenarios
2. **Use Console**: Check browser console for tracking events
3. **Document Tests**: Keep track of your tests and results
4. **Use Quality Assurance**: Use Adobe Target's QA mode to preview experiences
5. **Mobile Testing**: Test on different screen sizes
6. **Conversion Tracking**: Set up success metrics for each test

## Adobe Target Concepts to Practice

- [x] Visual Experience Composer (VEC)
- [x] Form-Based Experience Composer
- [x] A/B Testing
- [x] Experience Targeting (XT)
- [x] Multivariate Testing (MVT)
- [x] Automated Personalization (AP)
- [x] Recommendations
- [x] Audience creation
- [x] Activity QA
- [x] Success metrics
- [x] Reporting and analytics

## Additional Resources

- [Adobe Target Documentation](https://experienceleague.adobe.com/docs/target/using/target-home.html)
- [Adobe Target Tutorials](https://experienceleague.adobe.com/docs/target-learn/tutorials/overview.html)
- [Adobe Target Certification Guide](https://experienceleague.adobe.com/docs/certification/program/technical-certifications/at/at-professional/at-p-business.html)

## Notes

- This website uses placeholder images from placeholder.com
- All tracking is logged to the browser console
- Replace the Adobe Launch script URL with your actual property ID
- The site is for practice purposes only

Good luck with your Adobe Target certification!
