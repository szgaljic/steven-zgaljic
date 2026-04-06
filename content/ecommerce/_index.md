---
title: AI for E-Commerce
date: 2026-04-06
type: landing

design:
  spacing: "6rem"

sections:

  #
  # Hero
  #

  - block: hero
    content:
      title: AI Automation for Shopify Stores
      text: Customer support bots, product content at scale, and abandoned cart recovery — set up in days, not months.
      primary_action:
        text: Book a Free Call
        url: "#contact"
        icon: rocket-launch
      secondary_action:
        text: See Pricing
        url: "#pricing"
    design:
      spacing:
        padding: [0, 0, 0, 0]
        margin: [0, 0, 0, 0]
      css_class: "dark"
      background:
        color: "navy"
        image:
          filename: hero.png
          filters:
            brightness: 0.5

  #
  # Services
  #

  - block: cta-image-paragraph
    id: services
    content:
      items:
        - title: The Support Bot
          text: An AI chatbot trained on your products, policies, and order data. Handles questions, tracks orders, and processes returns — 24/7, without hiring.
          feature_icon: check
          features:
            - "Trained on your product catalog & FAQs"
            - "Real-time order tracking & status"
            - "Handles returns and common requests"
          image: tech.png
        - title: The Content Machine
          text: Bulk-generate SEO-optimized product descriptions that match your brand voice. Turn a spreadsheet of specs into a full catalog in hours, not weeks.
          feature_icon: check
          features:
            - "SEO-optimized, brand-consistent copy"
            - "Bulk generation from product specs"
            - "Titles, descriptions, and meta tags"
          image: plan.png
        - title: The Cart Saver
          text: AI-personalized email and SMS sequences that bring shoppers back. Dynamic content based on exactly what they left behind.
          feature_icon: check
          features:
            - "AI-written personalized messages"
            - "Triggered by cart abandonment events"
            - "Recover 15-25% of lost sales"
          image: team.png

  #
  # Pricing
  #

  - block: markdown
    id: pricing
    content:
      title: 'E-Commerce AI Pricing'
      subtitle: 'Fixed-price packages. No hourly billing. No surprises.'
      text: |
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin-top: 2rem;">

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem; text-align: center;">
            <h3 style="font-size: 1.25rem; font-weight: bold;">Starter</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$500</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">The Content Machine</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; Up to 100 product descriptions</li>
              <li>&#10003; SEO-optimized, brand-matched</li>
              <li>&#10003; Delivered in 48 hours</li>
              <li>&#10003; One round of revisions</li>
            </ul>
            <a href="#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Get Started</a>
          </div>

          <div style="border: 2px solid #4f46e5; border-radius: 12px; padding: 2rem; text-align: center; position: relative;">
            <span style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #4f46e5; color: white; padding: 2px 16px; border-radius: 12px; font-size: 0.85rem;">Most Popular</span>
            <h3 style="font-size: 1.25rem; font-weight: bold;">Growth</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$2,000</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">Support Bot or Cart Saver</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; Full chatbot or cart recovery build</li>
              <li>&#10003; Integrated with your Shopify store</li>
              <li>&#10003; Testing & deployment</li>
              <li>&#10003; 30 days of support</li>
            </ul>
            <a href="#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Get Started</a>
          </div>

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem; text-align: center;">
            <h3 style="font-size: 1.25rem; font-weight: bold;">Full Stack</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$5,000+</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">All three services</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; Support Bot + Content + Cart Saver</li>
              <li>&#10003; Custom workflows & integrations</li>
              <li>&#10003; Full store AI overhaul</li>
              <li>&#10003; 60 days of support</li>
            </ul>
            <a href="#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Book a Call</a>
          </div>

        </div>
    design:
      css_style: "text-align: center; padding: 40px 20px;"

  #
  # Results
  #

  - block: markdown
    id: results
    content:
      title: 'E-Commerce Results'
      subtitle: 'AI-driven outcomes for online stores'
      text: |
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">60% fewer tickets</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">AI Chatbot for Fashion Store</h4>
            <p>Built a support bot trained on 2,000+ products that handles sizing questions, order tracking, and returns — cutting ticket volume by 60% in the first month.</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">500 descriptions in 2 days</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">Catalog Launch for Home Goods Store</h4>
            <p>Generated SEO-optimized product descriptions for 500 new SKUs in 48 hours — what would have taken a copywriter weeks.</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">22% cart recovery</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">Cart Saver for DTC Supplements Brand</h4>
            <p>AI-personalized abandoned cart emails recovered 22% of lost sales with dynamic product recommendations and smart timing.</p>
          </div>

        </div>

        <p style="text-align: center; margin-top: 2rem; font-style: italic; color: #6b7280;">*Case studies represent typical project outcomes. Details anonymized for client privacy.*</p>
    design:
      css_class: "bg-gray-100 dark:bg-gray-900"
      css_style: "padding: 40px 20px;"

  #
  # Contact
  #

  - block: markdown
    id: contact
    content:
      title: "Ready to Automate Your Store?"
      text: |
        Book a free 15-minute call to talk about what AI can do for your Shopify store.

        <div style="text-align: center; margin: 2rem 0;">
          <a href="https://calendly.com/YOUR-LINK-HERE" target="_blank" style="display: inline-block; background-color: #4f46e5; color: white; padding: 14px 28px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 1.1rem;">Book a Free 15-Min Call</a>
        </div>

        <p style="text-align: center; margin-bottom: 2rem; color: #6b7280;">Or send me a message below:</p>

        <form id="contactForm" style="color: #333;">
          <label for="name" style="margin-top: 1rem; display: block;">Name</label>
          <input type="text" id="name" name="name" required style="width: 100%; padding: 8px; margin-bottom: 16px; border: 1px solid #ccc; border-radius: 4px;">

          <label for="email" style="margin-top: 1rem; display: block;">Email Address</label>
          <input type="email" id="email" name="email" required style="width: 100%; padding: 8px; margin-bottom: 16px; border: 1px solid #ccc; border-radius: 4px;">

          <label for="message" style="margin-top: 1rem; display: block;">Message</label>
          <textarea id="message" name="message" required style="width: 100%; padding: 8px; margin-bottom: 16px; border: 1px solid #ccc; border-radius: 4px; height: 100px;"></textarea>

          <div class="g-recaptcha" data-sitekey="6LcVrHwqAAAAAMuLnXNeRYqgiP7qluiMf3qLofeB"></div>

          <button type="submit" style="background-color: #04AA6D; color: white; padding: 14px 20px; border: none; border-radius: 4px; cursor: pointer; margin-top: 1rem;">Submit</button>
        </form>

        <script src="https://www.google.com/recaptcha/api.js" async defer></script>

        <div id="responseMessage"></div>
    design:
      css_class: "bg-gray-100 dark:bg-gray-900"
      css_style: "text-align: left; font-size: 16px; padding: 20px;"
---