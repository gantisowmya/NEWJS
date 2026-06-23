# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apsrtc.spec.ts >> Verify APSRTC website
- Location: tests\apsrtc.spec.ts:3:5

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('//span[text()=\'HYDERABAD\']')
    - locator resolved to <span>HYDERABAD</span>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e5]:
    - link "eTicket Login" [ref=e6] [cursor=pointer]:
      - /url: /oprs-web/login/show.do
    - link "ATB/OPR Login" [ref=e7] [cursor=pointer]:
      - /url: https://agents.apsrtconline.in
    - generic [ref=e8]:
      - generic [ref=e9]: (24/7 Customer Support)
      - text: 0866 2570005/149
  - generic [ref=e11]:
    - link "Home" [ref=e12] [cursor=pointer]:
      - /url: /oprs-web/guest/home.do?h=1
    - link "Ticket Status" [ref=e13] [cursor=pointer]:
      - /url: /oprs-web/ticket/waitlist.do
    - link "Cancel Ticket" [ref=e14] [cursor=pointer]:
      - /url: /oprs-web/guest/ticket/cancel.do
    - link "Track Service" [ref=e15] [cursor=pointer]:
      - /url: /oprs-web/services/cancel.do
    - link "Gallery" [ref=e16] [cursor=pointer]:
      - /url: /oprs-web/services/coaches.do
    - link "Wallet" [ref=e17] [cursor=pointer]:
      - /url: /oprs-web/wallet/traxnHistory.do
    - link "TimeTable / Track" [ref=e18] [cursor=pointer]:
      - /url: /oprs-web/services/timeTable.do
    - link "Grievance" [ref=e19] [cursor=pointer]:
      - /url: /oprs-web/cust/wftfeedback.do
    - link "Logistics" [ref=e20] [cursor=pointer]:
      - /url: https://cargo.apsrtconline.in/login
  - generic [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e25]:
        - generic [ref=e26]:
          - heading "Search for bus tickets!" [level=1] [ref=e28]
          - status [ref=e29]: 2 results are available, use up and down arrow keys to navigate.
          - textbox "Enter bording place name or city and select place from the dropdown list." [active] [ref=e30]: Hyderabad
          - status [ref=e31]
          - textbox "Enter alighting place name or city and select place from the dropdown list." [ref=e32]: To
          - textbox [ref=e33]: Depart On
          - textbox [ref=e34]: For Roundtrip
          - button "Check Availability" [ref=e35] [cursor=pointer]
        - generic [ref=e39]:
          - generic [ref=e40] [cursor=pointer]: •
          - generic [ref=e41] [cursor=pointer]: •
          - generic [ref=e42] [cursor=pointer]: •
          - generic [ref=e43] [cursor=pointer]: •
      - generic [ref=e45]:
        - generic [ref=e46]:
          - heading "Popular Routes" [level=2] [ref=e47]
          - list [ref=e48]:
            - listitem [ref=e49]:
              - link "HYDERABAD - VIJAYAWADA" [ref=e50] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e51]:
              - link "HYDERABAD - VISAKHAPATNAM" [ref=e52] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e53]:
              - link "TIRUPATI - CHENNAI" [ref=e54] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e55]:
              - link "HYDERABAD - TIRUPATI" [ref=e56] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e57]:
              - link "BENGALURU - TIRUPATI" [ref=e58] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e59]:
              - link "HYDERABAD - NELLORE" [ref=e60] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e61]:
              - link "HYDERABAD - ONGOLE" [ref=e62] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e63]:
              - link "VIJAYAWADA - TIRUPATI" [ref=e64] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e65]:
              - link "VIJAYAWADA - HYDERABAD" [ref=e66] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e67]:
              - link "VIJAYAWADA - BENGALURU" [ref=e68] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e69]:
              - link "VISHAKAPATNAM - HYDERABAD" [ref=e70] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e71]:
              - link "NELLORE - BENGALURU" [ref=e72] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e73]:
              - link "CHENNAI - TIRUPATI" [ref=e74] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e75]:
              - link "BENGALURU - VIJAYAWADA" [ref=e76] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e77]:
              - link "TIRUPATI - HYDERABAD" [ref=e78] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e79]:
              - link "TIRUPATI - BENGALURU" [ref=e80] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e81]:
              - link "VIJAYAWADA - VISHAKAPATNAM" [ref=e82] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e83]:
              - link "VISHAKAPATNAM - VIJAYAWADA" [ref=e84] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e85]:
              - link "VISHAKAPATNAM - KAKINADA" [ref=e86] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e87]:
              - link "VISHAKAPATNAM - SRIKAKULAM" [ref=e88] [cursor=pointer]:
                - /url: "#"
            - listitem [ref=e89]:
              - link "VISHAKAPATNAM - RAJAMAHENDRAVARAM" [ref=e90] [cursor=pointer]:
                - /url: "#"
        - generic [ref=e94]:
          - generic [ref=e95] [cursor=pointer]: •
          - generic [ref=e96] [cursor=pointer]: •
        - generic [ref=e97]:
          - heading "News & Updates" [level=2] [ref=e98]
          - generic [ref=e101]:
            - generic [ref=e102]: Book Round Trip Tickets
            - generic [ref=e103]: Get 10% Discount on all services
            - generic [ref=e104]: "Awards-2019 - APSRTC bagged various awards:"
            - generic [ref=e105]: 1. Smart City Empowering India Awards - 2019 for Best Smart Mobility Project.
            - generic [ref=e106]: 2. National Public Transport Excellence Awards 2019 for Digital Initiatives.
            - generic [ref=e107]: 3. APSRTC bagged two National awards from 2019 ASRTU for effective operation of buses. 4. APSRTC bags 3 India bus awards for good Performance in different Categories.
            - generic [ref=e108]: 60 DAYS BOOKING
            - generic [ref=e109]: Now you can book tickets for 60 days in advance.
            - generic [ref=e110]: IMPROVISED ONLINE BOOKING
            - generic [ref=e111]: 1. Revamped Online booking page.
            - generic [ref=e112]: 2. Login is not mandatory, you can book now as Guest user!
            - generic [ref=e113]: 3. More options available for choosing service(by Bus Type, sort by departure time and fare).
            - generic [ref=e114]: Awards 2018
            - generic [ref=e115]: APSRTC received three Bus India awards at Kaula Lumpur in the following categories 1. Best employee welfare initiatives in APSRTC 2. Best marketing initiatives 3. Best passenger friendly Mobile App
            - generic [ref=e116]: Awards
            - generic [ref=e118]: Winner for achieving highest KMPL in fuel efficiency for Mofussil services 2012-13.
            - generic [ref=e120]: Winner for achieving highest KMPL in fuel efficiency by Vijayawada - Urban services 2012-13.
            - generic [ref=e122]: Winner for achieving the best Road Safety record Mofussil Services for the year 2012-13.
            - generic [ref=e124]: Winner for achieving the maximum improvement in vehicle productivity for Mofussil services for the year 2012-13.
      - generic [ref=e125]:
        - generic [ref=e126]: “
        - generic [ref=e127]:
          - paragraph [ref=e128]: This is a game-changer! APSRTC has made commuting so much easier by allowing UPI payments for tickets. It’s fast, convenient, and I don’t have to worry about carrying change anymore. Kudos to APSRTC for embracing technology!
          - generic [ref=e129]:
            - text: Saran
            - text: Software Engineer
        - generic [ref=e130]: ”
      - generic [ref=e132]:
        - heading "Click the below to get download the APSRTC mobile App" [level=4] [ref=e133]
        - generic [ref=e135]:
          - link "Android Mobile App" [ref=e137] [cursor=pointer]:
            - /url: "#"
            - img [ref=e139]
            - paragraph [ref=e141]: Android Mobile App
          - link "iOS Mobile App" [ref=e143] [cursor=pointer]:
            - /url: "#"
            - img [ref=e145]
            - paragraph [ref=e147]: iOS Mobile App
          - generic [ref=e148]:
            - img [ref=e150]
            - paragraph [ref=e152]: Scan the QR to download the App
    - generic [ref=e154]:
      - generic [ref=e155]:
        - link "FAQs" [ref=e156] [cursor=pointer]:
          - /url: /oprs-web/home/faq.do
        - text: "|"
        - link "Privacy Policy" [ref=e157] [cursor=pointer]:
          - /url: /oprs-web/home/privacy.do
        - text: "|"
        - link "Terms & Conditions" [ref=e158] [cursor=pointer]:
          - /url: /oprs-web/home/terms.do
        - text: "|"
        - link "Contact Us" [ref=e159] [cursor=pointer]:
          - /url: /oprs-web/home/contactus.do
        - text: "|"
        - link "About Us" [ref=e160] [cursor=pointer]:
          - /url: /oprs-web/home/aboutus.do
        - text: "Version v5.5.0 | Copyright © 2011 apsrtconline.in, All rights reserved. Date : 09-04-2026 18:42"
      - generic [ref=e161]:
        - generic [ref=e162] [cursor=pointer]: "Follow us on:"
        - generic "APSRTC on Facebook" [ref=e163] [cursor=pointer]
        - generic "APSRTC on Twitter" [ref=e164] [cursor=pointer]
      - generic "Powered by AbhiBus." [ref=e166]
  - list [ref=e167]:
    - generic [ref=e168]:
      - text: HYDERABAD
      - text: Hyderabad Hyderabad Hyderabad Telangana 500001
    - generic [ref=e169]:
      - text: HYDERABAD-AIRPORT-RGIA-PICKUP POINT-D
      - text: Telangana Shamshabad Shamshabad Hyderabad Telangana 501218
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test('Verify APSRTC website',async({page})=>{
  4  |     await page.goto("https://www.apsrtconline.in/oprs-web/");
  5  |     await page.locator("input[id='fromPlaceName']").fill("Hyderabad");
> 6  |     await page.locator("//span[text()='HYDERABAD']").click();
     |                                                      ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  7  |     await page.locator("input[id='toPlaceName']").fill("Kadapa");
  8  |     await page.locator("//span[text()='KADAPA']").click();
  9  |     // await page.locator("input[id='txtJourneyDate']").fill("30/05/2026");
  10 |     // await page.keyboard.press("Escape");
  11 |     await page.click("input[id='txtJourneyDate']");
  12 |     await page.locator("(//a[text()='19'])[1]").click();
  13 |     await page.waitForTimeout(5000);
  14 |     await page.click("input[id='searchBtn']");
  15 |     await expect(page.getByText("Book ticket in advance")).toBeVisible();
  16 |     await page.locator("//span[text()='Bus Type']").click();
  17 |     await page.locator("//span[normalize-space()='A/C CLASS']").click();
  18 |     let acServices = await page.locator("div.srvceNO:visible").all();
  19 |     //div[@class='srvceNO' and not(ancestor::div[@style='display: none;'])]
  20 |     console.log("Number of A/C CLASS services " + acServices.length);
  21 |     for (const service of acServices) {
  22 |         const text = (await service.innerText()).trim();
  23 |         console.log(text);
  24 |     }
  25 | });
```