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
      title: CTO & AI Advisor
      text: I help businesses cut costs and move faster with AI — from strategy to production-ready automation.
      primary_action:
        text: Book a Free Call
        url: /#contact
        icon: rocket-launch
      secondary_action:
        text: See What I Do
        url: /#services
      announcement:
        text: "Now booking projects."
        link:
          text: "See availability →"
          url: "/#contact"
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
  # Tagline
  #

  - block: markdown
    id: tagline
    content:
      title: 'Hands-on AI expertise from a seasoned technology leader. No fluff. No theory. Just results.'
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
            I build AI systems that actually ship — not slide decks about what's possible. From customer support bots to full workflow automation, I turn AI from a buzzword into a working part of your business.

            As CTO at Jahnel Group, I've spent years leading technology strategy and software development at scale. Now I bring that same hands-on expertise to businesses ready to move fast with AI.
          image: pic.jpg
    design:
      columns: 2
      css_class: "bg-gray-100 dark:bg-gray-900"

  #
  # Services
  #

  - block: markdown
    id: services
    content:
      title: 'What I Do'
      subtitle: 'Three focused areas where I deliver results.'
      text: |
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <h3 style="font-size: 1.4rem; font-weight: bold; margin-bottom: 0.75rem;">AI for E-Commerce</h3>
            <p style="margin-bottom: 1rem;">AI-powered support bots, product content at scale, and cart recovery for Shopify stores.</p>
            <ul style="list-style: none; padding: 0; line-height: 2;">
              <li>&#10003; Customer support automation</li>
              <li>&#10003; Product content generation</li>
              <li>&#10003; Abandoned cart recovery</li>
            </ul>
            <a href="/ecommerce/" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">Learn More →</a>
          </div>

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <h3 style="font-size: 1.4rem; font-weight: bold; margin-bottom: 0.75rem;">Custom AI Development</h3>
            <p style="margin-bottom: 1rem;">Purpose-built AI agents, workflow automation, and integrations tailored to your business.</p>
            <ul style="list-style: none; padding: 0; line-height: 2;">
              <li>&#10003; AI agents & chatbots</li>
              <li>&#10003; Workflow automation</li>
              <li>&#10003; API integrations</li>
            </ul>
            <a href="/custom-ai/" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">Learn More →</a>
          </div>

          <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 2rem;">
            <h3 style="font-size: 1.4rem; font-weight: bold; margin-bottom: 0.75rem;">AI Strategy & Advisory</h3>
            <p style="margin-bottom: 1rem;">Fractional CTO and AI consulting to set your technology direction and avoid costly mistakes.</p>
            <ul style="list-style: none; padding: 0; line-height: 2;">
              <li>&#10003; AI readiness audits</li>
              <li>&#10003; Implementation roadmaps</li>
              <li>&#10003; Architecture review</li>
            </ul>
            <a href="/strategy/" style="display: inline-block; margin-top: 1.5rem; background-color: #4f46e5; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">Learn More →</a>
          </div>

        </div>
    design:
      css_style: "text-align: center; padding: 40px 20px;"

  #
  # Contact
  #

  - block: markdown
    id: contact
    content:
      title: "Let's Talk"
      text: |
        Ready to put AI to work in your business? Book a free 15-minute call or send me a message.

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