# React + Vite

# EmailJS -  Email Services
used EmailJS - email services to recieve the form details submitted through contact form on my email.

steps - 
- go to EmailJS, create account and login
- Add new service 
    -> choose the personal service you have(Gmail, Yahoo, Outook, etc) 
    -> Connect Account (Allows 500 Emails/day for free subscription) 
    -> service ID is created, -> account (public key) -> email templates (create contact us email template), get template ID
    -> copy service ID, public key & template ID
    -> save the information in .env file (service ID, public key, template id)

- Install EmailJS pkg - npm i @emailjs/browser