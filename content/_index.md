---
#title: 'Home'
date: 2023-10-24
type: landing

design:
  # Default section spacing
  spacing: "6rem"

sections:

  #
  # Hero
  #

  - block: hero
    content:
      title: Stop Wasting Time on Tasks AI Can Handle.
      text: AI chatbots, workflow automation, and custom integrations — delivered in days, not months.
      primary_action:
        text: Book a Free Call
        url: /#contact
        icon: rocket-launch
      secondary_action:
        text: See Pricing
        url: /#pricing
      announcement:
        text: "Now booking projects."
        link:
          text: "See availability →"
          url: "/#contact"
    design:
      spacing:
        padding: [0, 0, 0, 0]
        margin: [0, 0, 0, 0]
      # For full-screen, add `min-h-screen` below
      css_class: "dark"
      background:
        color: "navy"
        image:
          # Add your image background to `assets/media/`.
          filename: hero.png
          filters:
            brightness: 0.5

  #
  # Tagline
  #
    
  - block: markdown
    id: tagline
    content:
      title: 'AI solutions that save you hours every week — so you can focus on growing your business.'
    design:
      css_style: "text-align: center; font-size: 24px; font-weight: bold; padding: 50px 0;"

  #
  # About
  #

  - block: cta-image-paragraph
    id: about
    content:
      items:
        - title: Hi, I'm Steven.
          text: |
            I help startups and solopreneurs implement AI solutions that save time and cut costs — without needing a technical team. From chatbots to workflow automation, I deliver production-ready AI tools in days, not months.

            As CTO at Jahnel Group, I've led technology strategy and software development for years. Now I'm bringing that same hands-on expertise to smaller teams who want to move fast with AI.
          image: pic.jpg
    design:
      columns: 2
      css_class: "bg-gray-100 dark:bg-gray-900"

  #
  # Services
  #

  - block: cta-image-paragraph
    id: services
    content:
      items:
        - title: AI Chatbots & Agents
          text: Deploy intelligent chatbots that handle customer support, qualify leads, and answer internal questions — 24/7, without hiring.
          feature_icon: check
          features:
            - "Customer support bots"
            - "Lead generation chatbots"
            - "Internal knowledge base Q&A"
          image: tech.png
        - title: Workflow Automation
          text: Eliminate repetitive tasks by connecting AI to your existing tools. Automate what slows you down.
          feature_icon: check
          features:
            - "Email triage & auto-responses"
            - "Data entry & document processing"
            - "Report generation & scheduling"
          image: plan.png
        - title: AI Strategy Consulting
          text: Not sure where to start? Get a clear audit of your workflows and a prioritized roadmap for AI adoption.
          feature_icon: check
          features:
            - "AI readiness audit"
            - "Tool & platform selection"
            - "Implementation roadmap"
          image: team.png
        - title: Custom AI Integrations
          text: Plug AI directly into the tools you already use — CRMs, Slack, spreadsheets, and internal systems.
          feature_icon: check
          features:
            - "CRM & sales tool integrations"
            - "Slack & Teams AI assistants"
            - "API connections to internal tools"
          image: hero.png

  #
  # Pricing
  #

  - block: markdown
    id: pricing
    content:
      title: 'Simple, Transparent Pricing'
      subtitle: 'Fixed-price projects. No hourly billing. No surprises.'
      text: |
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin-top: 2rem;">

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem; text-align: center;">
            <h3 style="font-size: 1.25rem; font-weight: bold;">Starter</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$500</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">Perfect for getting started</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; AI readiness audit</li>
              <li>&#10003; One simple bot or automation</li>
              <li>&#10003; Tool recommendations report</li>
              <li>&#10003; 1-hour strategy call</li>
            </ul>
            <a href="/#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Get Started</a>
          </div>

          <div style="border: 2px solid #4f46e5; border-radius: 12px; padding: 2rem; text-align: center; position: relative;">
            <span style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #4f46e5; color: white; padding: 2px 16px; border-radius: 12px; font-size: 0.85rem;">Most Popular</span>
            <h3 style="font-size: 1.25rem; font-weight: bold;">Growth</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$2,000</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">Full build & deployment</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; Full chatbot or automation build</li>
              <li>&#10003; Integration with your existing tools</li>
              <li>&#10003; Testing & deployment</li>
              <li>&#10003; 30 days of support</li>
            </ul>
            <a href="/#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Get Started</a>
          </div>

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem; text-align: center;">
            <h3 style="font-size: 1.25rem; font-weight: bold;">Custom</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$5,000+</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">End-to-end AI solution</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; End-to-end AI solution</li>
              <li>&#10003; Multiple integrations & workflows</li>
              <li>&#10003; Custom training & fine-tuning</li>
              <li>&#10003; 60 days of support</li>
            </ul>
            <a href="/#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Book a Call</a>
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
      title: 'Results'
      subtitle: 'Real-world examples of AI in action'
      text: |
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">60% fewer tickets</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">Automated Customer Support for E-Commerce Store</h4>
            <p>Built an AI chatbot that handles product questions, order status, and returns — reducing support ticket volume by 60% in the first month.</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">3x faster responses</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">AI Lead Qualification Chatbot for SaaS Startup</h4>
            <p>Deployed a lead qualification bot that engages website visitors instantly, asks qualifying questions, and routes hot leads to sales — cutting response time from hours to seconds.</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">10 hrs/week saved</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">Invoice Processing Automation for Consulting Firm</h4>
            <p>Automated document intake, data extraction, and CRM entry — saving over 10 hours per week of manual data entry.</p>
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
      title: "Let's Talk"
      text: |
        Ready to save hours every week with AI? Book a free 15-minute call or send me a message.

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