---
title: Custom AI Development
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
      title: Custom AI That Fits Your Business
      text: AI agents, workflow automation, and integrations built around how you actually work.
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
        - title: AI Agents & Chatbots
          text: Custom-trained AI agents that understand your business, your data, and your customers. Deployed wherever your team and customers already are.
          feature_icon: check
          features:
            - "Internal knowledge assistants"
            - "Customer-facing AI agents"
            - "Multi-channel deployment"
          image: tech.png
        - title: Workflow Automation
          text: Connect AI to your existing stack and eliminate the repetitive tasks that eat up your team's time every week.
          feature_icon: check
          features:
            - "Email triage & auto-responses"
            - "Document processing & data extraction"
            - "Report generation & scheduling"
          image: plan.png
        - title: API Integrations
          text: Plug AI directly into the tools you already use — CRMs, Slack, spreadsheets, and internal systems.
          feature_icon: check
          features:
            - "CRM & sales tool integrations"
            - "Slack & Teams AI assistants"
            - "Custom API connections"
          image: team.png

  #
  # Pricing
  #

  - block: markdown
    id: pricing
    content:
      title: 'Custom AI Pricing'
      subtitle: 'Fixed-price projects. Scoped before we start.'
      text: |
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin-top: 2rem;">

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem; text-align: center;">
            <h3 style="font-size: 1.25rem; font-weight: bold;">Starter</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$1,000</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">Single automation or chatbot</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; One AI automation or simple chatbot</li>
              <li>&#10003; One tool integration</li>
              <li>&#10003; Testing & deployment</li>
              <li>&#10003; 14 days of support</li>
            </ul>
            <a href="#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Get Started</a>
          </div>

          <div style="border: 2px solid #4f46e5; border-radius: 12px; padding: 2rem; text-align: center; position: relative;">
            <span style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #4f46e5; color: white; padding: 2px 16px; border-radius: 12px; font-size: 0.85rem;">Most Popular</span>
            <h3 style="font-size: 1.25rem; font-weight: bold;">Standard</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$3,000</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">Full AI agent or automation</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; Full AI agent or multi-step automation</li>
              <li>&#10003; Multiple integrations</li>
              <li>&#10003; Testing & deployment</li>
              <li>&#10003; 30 days of support</li>
            </ul>
            <a href="#contact" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold;">Get Started</a>
          </div>

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem; text-align: center;">
            <h3 style="font-size: 1.25rem; font-weight: bold;">Enterprise</h3>
            <p style="font-size: 2.5rem; font-weight: bold; margin: 0.5rem 0;">$7,000+</p>
            <p style="color: #6b7280; margin-bottom: 1rem;">Multi-system AI solution</p>
            <ul style="text-align: left; list-style: none; padding: 0; margin-top: 1rem; line-height: 2;">
              <li>&#10003; End-to-end AI system</li>
              <li>&#10003; Multi-system integration</li>
              <li>&#10003; Custom training & fine-tuning</li>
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
      title: 'Custom AI Results'
      subtitle: 'Built-to-fit AI solutions in action'
      text: |
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">8 hrs/week saved</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">AI Email Triage for Marketing Agency</h4>
            <p>Built an AI system that reads incoming emails, categorizes by urgency and topic, drafts responses, and routes to the right team member — saving 8+ hours per week.</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">40% faster onboarding</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">Internal Knowledge Bot for SaaS Company</h4>
            <p>Deployed an AI assistant trained on internal docs, Notion, and Slack history — new hires get answers instantly instead of waiting for teammates.</p>
          </div>

          <div style="border: 1px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <p style="font-size: 2rem; font-weight: bold; color: #4f46e5; margin-bottom: 0.5rem;">3x faster lead response</p>
            <h4 style="font-weight: bold; margin: 0.5rem 0;">AI Sales Assistant with CRM Integration</h4>
            <p>Connected an AI agent to HubSpot that qualifies leads, enriches contact data, and sends personalized follow-ups — cutting response time from hours to minutes.</p>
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
      title: "Let's Build Something"
      text: |
        Tell me what's slowing your team down — I'll show you how AI can fix it.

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