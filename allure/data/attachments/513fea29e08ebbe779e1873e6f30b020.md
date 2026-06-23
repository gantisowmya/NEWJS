# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: paganisation.spec.ts >> Create and Delete Employee using Xpath and CSS
- Location: tests\paganisation.spec.ts:7:5

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('//button[@type=\'submit\']')
    - locator resolved to <button type="submit" data-v-10d463b7="" data-v-0af708be="" class="oxd-button oxd-button--medium oxd-button--main orangehrm-login-button">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

```
Tearing down "context" exceeded the test timeout of 500000ms.
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e12]:
        - generic [ref=e14]:
          - generic [ref=e15]:
            - generic [ref=e16]: 
            - generic [ref=e17]: Username
          - textbox "Username" [ref=e19]: testadmin
        - generic [ref=e21]:
          - generic [ref=e22]:
            - generic [ref=e23]: 
            - generic [ref=e24]: Password
          - textbox "Password" [active] [ref=e26]: Vibetestq@123#
        - button "Login" [ref=e28] [cursor=pointer]
        - paragraph [ref=e30] [cursor=pointer]: Forgot your password?
      - generic [ref=e31]:
        - generic [ref=e32]:
          - link [ref=e33] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e36] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e39] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e42] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e45]:
          - paragraph [ref=e46]: OrangeHRM OS 5.8
          - paragraph [ref=e47]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e48] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e50]
```