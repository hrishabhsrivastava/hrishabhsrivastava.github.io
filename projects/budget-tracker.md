---
layout: default
title: Budget Tracker
permalink: /projects/budget-tracker/
---

# Budget Tracker

A private budgeting app for your phone that shows what you've spent, earned and have left each month.

## About

Budget Tracker is a free app for logging what you spend and earn in a few taps. It shows how much is left this month, where your money went, and who owes whom after shared bills. Your budget is encrypted on your device with a passphrase only you know, so nobody else can read your entries, including me. It's for anyone who wants a simple, private way to keep an eye on their money. I built it to track my own spending, because other budgeting apps didn't do what I wanted, to learn how apps are made, and so friends and family could use it too.

## Screenshots

These screenshots use sample data.

<div class="screens">
  <figure>
    <img src="/assets/images/budget-tracker/month.webp" alt="Home screen showing what is left to spend this month">
    <figcaption>Your month at a glance</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/budget-tracker/categories.webp" alt="Spending chart with a limit for each category">
    <figcaption>Where the money went</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/budget-tracker/split.webp" alt="A 90 dollar grocery bill split between three people">
    <figcaption>Split a bill with friends</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/budget-tracker/people.webp" alt="List of payments a friend still owes">
    <figcaption>See who owes whom</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/budget-tracker/reminder.webp" alt="Form for repeating a payment every month with a reminder">
    <figcaption>Set subscription reminders</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/budget-tracker/dark.webp" alt="The home screen in the dark lavender theme">
    <figcaption>Choose a theme, light or dark</figcaption>
  </figure>
</div>

## Main features

- **Quick entries and a clear monthly view.** Add an amount, a currency, whether you spent or earned it, and a category. The date, time and time zone are saved for you. Each month shows what you earned, what you spent and what's left, with a spending pie chart, optional limits per category and a six-month trend. Set your monthly salary once and it counts every month.
- **Private by design.** You choose a passphrase when you start. Your entries are encrypted on your device before they're saved online, and a recovery code lets you back in if you forget the passphrase.
- **Split costs, including with other people.** Split one payment between categories, for example groceries and family. Or mark part of a bill as owed by friends: pay $60 for dinner with two friends and only your $20 counts as spending. The People screen shows who owes you and whom you owe, with a tick for when it's paid back.
- **Subscription reminders.** Mark a subscription as repeating (monthly, every two months, yearly or any interval you choose) and pick how many days ahead to be reminded. When a payment is due, the app shows it the next time you open it, and you can log it in one tap.
- **Works offline, with bank import and export.** Entries you add offline save straight away and upload when you're back online. You can import a CSV file of transactions downloaded from your bank's website (RBC and most other banks). You can also export your entries or a monthly summary to open in Excel, Numbers or Google Sheets.

## Requirements

- **A phone or tablet with an up-to-date browser:**
  - Android: Google Chrome.
  - iPhone or iPad: Safari.
- **Versions:** the app is built for Chrome 111 or newer and iOS / iPadOS 16.4 or newer. Older versions haven't been tested and may not work.
- **A Google account.** It's the only way to sign in.
- **Internet** the first time you sign in on each device. After that it also works offline.
- **Nothing to install first.** It isn't in the App Store or Google Play. You open a web link and add the app to your home screen from your browser.

It also opens in a computer's web browser, but it's designed for phones and tablets.

## Install, open and uninstall

You don't download a file or use an app store, so you won't see an "unknown app" or "unknown developer" warning. The only screens that aren't part of the app are your browser's own "install" or "Add to Home Screen" screen and Google's sign-in page.

### Android (Chrome)

1. On your phone, open **<https://budget-tracker-740e2.firebaseapp.com/>** in Chrome. A banner at the top says you're still in the browser. Tap **How?** to see these steps with pictures.
2. Tap **Install** in the banner if you see it. Otherwise tap **⋮** (top right), scroll down and tap **Install and create shortcut**. On some phones it's called **Install app** or **Add to Home screen**.
3. Tap **Install**. If you're asked, choose Install rather than Create shortcut.
4. Open **Budget Tracker** from your home screen or app drawer, and use that icon from now on.

### iPhone or iPad (Safari)

1. Open **<https://budget-tracker-740e2.firebaseapp.com/>** in **Safari**. If the link opened inside WhatsApp, Instagram or Gmail, choose **Open in Safari** first.
2. Tap the **Share** button, the square with an arrow. It's at the bottom of Safari on iPhone and at the top right on iPad. On newer iOS versions it may be behind **⋯**.
3. Scroll down, tap **Add to Home Screen**, then tap **Add**. If you see **Open as Web App**, leave it on.
4. Close Safari and open **Budget Tracker** from your home screen.

### The first time you open it

1. Tap **Continue with Google** and choose your Google account on Google's sign-in page.
2. Choose a **passphrase**. It encrypts your budget on your device.
3. Save the **recovery code** the app shows you. Use **Email it to myself**, **Copy** or **Save file**, then tick **I've saved my recovery code**. It's the only way back in if you forget your passphrase. Nobody, including me, can reset it for you.
4. Enter your name, home currency and monthly take-home salary, and pick a colour theme.
5. On a second phone or tablet, sign in with the same Google account and type your passphrase once.

### Uninstall

1. If you want, sign out first: **Settings** → **Sign out**. This locks the app on that device.
2. **Android:** touch and hold the Budget Tracker icon and choose **Uninstall**. **iPhone or iPad:** touch and hold the icon, choose to remove or delete it, and confirm.
3. Removing the app doesn't delete your budget. It stays saved online, encrypted, and comes back if you install the app again.
4. To delete your budget for good:
   1. Open the app and sign in.
   2. On the passphrase screen, tap **Forgot it? Use your recovery code**.
   3. Tap **Lost both? Start over**.
   4. Type **ERASE** and tap **Erase everything and start over**.

   This permanently deletes your entries and profile from the cloud. Your Google name and email stay in the app's sign-in list until I remove them; contact me through the app's **About** screen to ask.

### What has been tested

- **Tested on the live app** in a Chromium browser on a Linux cloud computer, set up to act like a Pixel 7 and like an iPhone 14:
  - the app link opens;
  - the "still in the browser" banner appears;
  - **How?** shows the steps above for each phone;
  - the install guide and its PDF load.

  The iPhone test used Chromium, not real Safari.
- **Tested during development** with Firebase's local test servers, not the live app or a real Google account:
  - signing in;
  - setting a passphrase and unlocking with it or with the recovery code;
  - the main features.
- **Not tested on real phones:** installing to the home screen, Google sign-in on the live app, uninstalling, and deleting your budget with **Start over**.

## Privacy

- **Account needed:** a Google account, used only to sign in. You don't need any API keys or passwords other than your own passphrase.
- **Where your budget is stored:** in the app's database on Google Firebase. Your entries, notes, categories, amounts, salary and the names of people in your splits are encrypted on your device (AES-256-GCM) before they're sent, using a key that only your passphrase or recovery code can unlock.
- **What I can see as the app's owner:**
  - your Google name and email (Google sign-in always shows these);
  - how many entries you have and in which months;
  - which entries involve money owed between people.

  I can't see amounts, notes, categories, names or your salary.
- **On your device:** an encrypted copy of your budget for offline use, and the key that unlocks it, until you sign out.
- **What else the app contacts:** free public exchange-rate services (the fawazahmed0 currency API and Frankfurter, which uses European Central Bank rates). Only currency codes are sent, never your budget.
- **No ads and no tracking.** The app contains no advertising or analytics code.
- **Bank files** you import are read on your device. Only the entries you choose to keep are saved, encrypted like everything else.
- **The recovery-code email** opens your own mail app with a message from you to you. It never passes through the app.

## Known limitations

- **No app store.** It's a web app that you add to your home screen. On iPhone and iPad you have to use Safari to install it.
- **Reminders appear only when you open the app.** There are no phone notifications.
- **No direct connection to your bank.** Transactions come in only from CSV files you download yourself.
- **Lost both your passphrase and your recovery code?** Your budget can't be recovered by anyone. The only option is to start over with an empty one.
- **No "delete my account" button in Settings.** Deleting your data takes the steps under Uninstall.
- **Budgets can't be shared.** Each person has their own separate budget. People you split costs with are just names: they aren't notified and don't need the app.
- **One home currency per account.** Other currencies are converted at the rate of the day you add the entry. When you use a new currency while offline, you have to type the rate yourself.
- **It runs on a free Firebase plan**, which covers a modest number of users. Very heavy use could reach its limits.
- **The source code isn't public yet**, so you can't check it for yourself.
- **Not tested on every phone.** See "What has been tested" above.

## Links

- **Use the app:** <https://budget-tracker-740e2.firebaseapp.com/>
- **Install guide with pictures:** <https://budget-tracker-740e2.firebaseapp.com/install/> ([PDF](https://budget-tracker-740e2.firebaseapp.com/install/budget-tracker-install-guide.pdf))

## Credits

Built by Hrishabh Srivastava, with help from [Claude Code](https://claude.com/claude-code), Anthropic's AI coding assistant.
