# How to use rent-ruby.com

Ruby at Mosswood, 3875 Ruby Street, Oakland, CA 94609.

The public site is https://rent-ruby.com/. The repair form is https://rent-ruby.com/maintenance.

## Someone at the building, or someone who wants to rent

Call or text **628-999-3912**. Email **hello@rent-ruby.com**.

A text to 628-999-3912 arrives on one phone. It does not copy anyone else. Nothing is typed in front of the text. Put the unit first, then what is broken. Say if a pet is in the unit.

On the site, Español stays on the page where you press it. It does not jump to another page.

Photos are at https://rent-ruby.com/gallery.

A viewing request is the form on the homepage. It opens an email to hello@rent-ruby.com. It does not book a time by itself.

### If someone is in danger

Do not use the form.

Gas, fire, or a person at risk: go to a safe spot and call **911**. For gas, do not use the elevator, do not flip a switch, and do not use a phone until you are outside. Use the stairs. If you cannot get out, close the door, call 911, and signal from a window.

A chemical spill or a strong unknown fume is the same: safe spot, then 911.

This form is a repair request. It is not a tip line and it is not a place to report a person.

### Maintenance Request

Open https://rent-ruby.com/maintenance.

1. Read the safety cards above the form. If it is an emergency, call 911 and stop.
2. Name. The person in the unit.
3. Unit. The apartment number. 199 on the form is only an example.
4. Best way to reach you: phone, text, or email. Then the number or email.
5. What's wrong. Tap a number. The number picks the topic.
6. What is broken, and where. The room, and what will not work. At least a short sentence.
7. Notes, if you have them. A pet to watch for, a gate code, or the best time. This box can be left empty.
8. Check both boxes. One says it is a real repair. One says it is not gas, fire, or a person at risk.
9. Send.

The topics are: no heat, no hot water, a leak, toilet, clogged drain, stove or refrigerator, lights or a breaker, door or lock, a pest, laundry, mailbox, or another repair.

After it sends, the page says thanks, we will respond as soon as we can, and if this is an emergency, call 911. It also shows a request number, the Pacific date and time, and the words that were received.

The status the resident sees is one of four: Received, We're on it, Scheduled, Done.

If the best contact was an email, a receipt email is attempted. The page always shows the receipt even when that email cannot be sent.

## For the building

The form email comes from Ruby Maintenance, maintenance@rent-ruby.com.

Today a real request is addressed to fsu9913@gmail.com and davecollins01@gmail.com. Cloudflare has not verified davecollins01@gmail.com, so Dave's copy does not go out. He has to open the Cloudflare verify email first. Until then, the request arrives at fsu9913@gmail.com.

hello@rent-ruby.com also forwards only to fsu9913@gmail.com. Dave is not on that forward yet, for the same reason.

maintenance@rent-ruby.com is free on Cloudflare. It is a forward, not a mailbox. It has no rule of its own, so mail to it also lands on fsu9913@gmail.com. Hector is not on the form and not on that address. His contact card has a phone and no email. Send that email and the forward can be pointed at him.

Unit 105 is the test unit. A form from unit 105 goes only to fsu9913@gmail.com. Do not use unit 105 for a real repair.

The staff email has three links and no comment box:

- We're on it
- Scheduled
- Done

Tap one link. That is the status the resident sees on the receipt. Heat, hot water, a leak, a toilet, electrical, and a door or lock are the urgent topics. Those are the same day once a person sees the log. The other topics are scheduled. The 30-day line on the page is the outer edge of the repair-and-deduct statute. It is not a promise to wait 30 days.

Gas, fire, or a person at risk is 911. It is not this form.

## Not done yet

The page is live. The mail to all three people is not.

- Dave verifies davecollins01@gmail.com.
- Hector's email gets added, then maintenance@ and the form can include him.
- hello@ can include Dave only after that same verify.

## This folder

The live pages are in `site/`. `npm run build` copies `site/` into `dist/`. That is what rent-ruby.com serves.

The other app in this folder is not the public site. Do not deploy it over rent-ruby.com. To run that app on this Mac: `npm install`, put `GEMINI_API_KEY` in `.env.local`, then `npm run dev`.
