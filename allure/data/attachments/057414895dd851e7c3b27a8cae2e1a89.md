# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shadowdom.spec.ts >> shadow dom example
- Location: tests\shadowdom.spec.ts:3:5

# Error details

```
TimeoutError: page.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('text=Drag, Drop & Shadow')
    - locator resolved to <a class="nav-link" href="javascript:void(0)" data-target="advanced-actions">…</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]: S
      - generic [ref=e6]:
        - heading "SANDBOX" [level=1] [ref=e7]
        - text: Practice Studio
      - text: 
    - generic [ref=e8]:
      - generic [ref=e9]:
        - paragraph [ref=e10]: Navigation
        - link " Command Center" [ref=e11] [cursor=pointer]:
          - /url: ../
          - generic [ref=e12]: 
          - text: Command Center
      - generic [ref=e13]:
        - paragraph [ref=e14]: Lab Modules
        - link " Inputs & Form Controls" [ref=e15] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [ref=e16]: 
          - text: Inputs & Form Controls
        - link " Dialogs & I-Frames" [ref=e17] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [ref=e18]: 
          - text: Dialogs & I-Frames
        - link " Async & Data Tables" [ref=e19] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [ref=e20]: 
          - text: Async & Data Tables
        - link " Drag, Drop & Shadow" [ref=e21] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [ref=e22]: 
          - text: Drag, Drop & Shadow
  - main [ref=e23]:
    - generic [ref=e24]:
      - generic [ref=e25]:
        - text: 
        - heading "Practice Laboratory" [level=2] [ref=e26]
      - generic [ref=e27]:
        - button "Toggle Theme" [ref=e28] [cursor=pointer]:
          - generic [ref=e29]: 
        - generic [ref=e30]: QA-CERTIFIED
        - generic [ref=e31]: 9:37:30 AM
    - generic [ref=e32]:
      - generic [ref=e34]:
        - generic [ref=e35]:
          - heading "Standard HTML Forms" [level=3] [ref=e36]
          - generic [ref=e37]:
            - generic [ref=e38]:
              - generic [ref=e39]: User ID (Unique Prop)
              - textbox "User ID (Unique Prop)" [ref=e40]:
                - /placeholder: e.g. EMP42
            - generic [ref=e41]:
              - generic [ref=e42]: Password (Masked)
              - textbox "Password (Masked)" [ref=e43]: secret123
            - generic [ref=e44]:
              - generic [ref=e45]: Multiselect Listbox
              - listbox [ref=e46]:
                - option "Java / Selenium" [ref=e47]
                - option "JS / Playwright" [ref=e48]
                - option "Python / PyTest" [ref=e49]
                - option "C# / NUnit" [ref=e50]
            - generic [ref=e51]:
              - generic [ref=e52]:
                - paragraph [ref=e53]: Status (Radio)
                - generic [ref=e54]:
                  - radio "Online" [ref=e55]
                  - text: Online
                - generic [ref=e56]:
                  - radio "Offline" [ref=e57]
                  - text: Offline
              - generic [ref=e58]:
                - paragraph [ref=e59]: Rights (Checkbox)
                - generic [ref=e60]:
                  - checkbox "Admin" [ref=e61]
                  - text: Admin
                - generic [ref=e62]:
                  - checkbox "Editor" [checked] [ref=e63]
                  - text: Editor
        - generic [ref=e64]:
          - heading "Advanced Input Types" [level=3] [ref=e65]
          - generic [ref=e66]:
            - generic [ref=e67]:
              - generic [ref=e68]: Upload Profile (File)
              - button "Choose File" [ref=e69]
            - generic [ref=e70]:
              - generic [ref=e71]: Skill Rating (Slider)
              - slider [ref=e72]: "7"
              - generic [ref=e73]: "Score: 7"
            - generic [ref=e74]:
              - generic [ref=e75]: Appointment (Date & Time)
              - textbox [ref=e76]
            - generic [ref=e77]:
              - generic [ref=e78]: ReadOnly Field
              - textbox [ref=e79]: CANNOT CHANGE ME
      - text:    
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test("shadow dom example", async ({page})=>{
  4  | 
  5  |     await page.goto("https://vibetestq.com/testweb/sandbox/");
> 6  |     await page.click("text=Drag, Drop & Shadow");
     |                ^ TimeoutError: page.click: Timeout 10000ms exceeded.
  7  |     await page.fill("input#shadow-txt","Hello Shadow DOM");
  8  |     // await page.locator("input#shadow-txt").getAttribute("value")
  9  |     let shadowText = await page.locator("input#shadow-txt").inputValue();
  10 |     console.log("Text in shadow dom is "+shadowText);
  11 | 
  12 |     // await page.locator("input#shadow-txt").click();
  13 |     // await page.click("text=Shadow DOM Button");
  14 |     // await page.getByText("Drag, Drop & Shadow").click();
  15 | 
  16 | 
  17 | })
  18 | 
```