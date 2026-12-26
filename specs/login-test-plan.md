# CURA Healthcare Login Test Plan

## Application Overview

Review and verify the CURA Healthcare Service login flow using Playwright and a Page Object Model. A shared beforeEach hook opens the homepage, confirms the title, and follows Make Appointment to the login page. Tests start with a fresh browser context and use the displayed demo credentials (John Doe / ThisIsNotAPassword). Implement the page abstraction in tests/pages/login.page.ts and the suite in tests/functional/login.spec.ts. Login form fields are #txt-username and #txt-password; the Login button is #btn-login. Invalid or empty submissions show: "Login failed! Please ensure the username and password are valid."

## Test Scenarios

### 1. Login

**Seed:** `tests/demo/test1.spec.ts`

#### 1.1. Positive: login with valid demo credentials

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. beforeEach: Open https://katalon-demo-cura.herokuapp.com/ in a fresh browser context.
    - expect: The page title is CURA Healthcare Service.
  2. beforeEach: Click the Make Appointment link to reach the login form.
    - expect: The Login heading and username/password fields are visible.
  3. Fill Username with John Doe and Password with ThisIsNotAPassword, then click Login.
    - expect: Login succeeds and the browser navigates to the appointment view (#appointment).
    - expect: The Make Appointment heading and appointment form are visible.
    - expect: No login failure message is shown.

#### 1.2. Negative: reject an unknown username with the valid demo password

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. beforeEach: Open the homepage in a fresh browser context, confirm the page title, and click Make Appointment to reach Login.
    - expect: The Login heading and credential fields are visible.
  2. Fill Username with invalid-user and Password with ThisIsNotAPassword, then click Login.
    - expect: The login page remains open.
    - expect: The error "Login failed! Please ensure the username and password are valid." is displayed.
    - expect: The appointment view is not accessible.

#### 1.3. Negative: reject a valid demo username with an incorrect password

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. beforeEach: Open the homepage in a fresh browser context, confirm the page title, and click Make Appointment to reach Login.
    - expect: The Login heading and credential fields are visible.
  2. Fill Username with John Doe and Password with invalid-password, then click Login.
    - expect: The login page remains open.
    - expect: The error "Login failed! Please ensure the username and password are valid." is displayed.
    - expect: The appointment view is not accessible.

#### 1.4. Negative: reject incorrect username and password

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. beforeEach: Open the homepage in a fresh browser context, confirm the page title, and click Make Appointment to reach Login.
    - expect: The Login heading and credential fields are visible.
  2. Fill Username with invalid-user and Password with invalid-password, then click Login.
    - expect: The login page remains open.
    - expect: The error "Login failed! Please ensure the username and password are valid." is displayed.
    - expect: The appointment view is not accessible.

#### 1.5. Negative: reject blank username and password

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. beforeEach: Open the homepage in a fresh browser context, confirm the page title, and click Make Appointment to reach Login.
    - expect: The Login heading and credential fields are visible.
  2. Leave both credential fields empty and click Login.
    - expect: The login page remains open.
    - expect: The error "Login failed! Please ensure the username and password are valid." is displayed.
    - expect: The appointment view is not accessible.
