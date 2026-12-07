# ThreadPalette

ThreadPalette brings running threads to the top of the BB sidebar. Give each project an icon or emoji, group related projects, and get a notification on your iPhone when a turn finishes.

**Requires BB 0.51.x.** [Install](#install) · [Sidebar](#sidebar) · [Project appearance](#project-appearance) · [Home screen icon](#home-screen-icon) · [iPhone notifications](#iphone-notifications)

<img src="screenshots/sidebar.png" alt="An expanded project with a running thread listed first, above the All threads section" width="500">

## Install

Run this command on the machine that hosts BB:

```sh
bb plugin install git:https://github.com/TeodorArg/bb-plugin-threadpalette.git@v0.4.0
```

In **Settings > Appearance > Interface**, set **Sidebar thread list** to **Projects and threads**. You can also select it from the command line:

```sh
bb settings ui set sidebar.threadListProvider threadpalette/projects
```

## Sidebar

A project with a running thread moves to the top of its group and opens automatically. If it belongs to a parent project, the parent opens too. Click the project name to expand or collapse it yourself. That choice lasts until the sidebar reloads.

| Control | What it does |
| --- | --- |
| **All threads** | Shows or hides conversations across projects, with the project name beside each thread. |
| **General Threads** | Shows or hides a parent project's own conversations. Its child projects stay in view. |
| Pencil beside a project | Opens **Project appearance**. |
| Plus beside a project | Opens the composer for a new thread in that project. |

In both the project list and **All threads**, running threads come first. Within each group, ThreadPalette sorts by creation time, newest first. Unread threads are highlighted. Hidden and archived threads are omitted.

### Group related projects

The public plugin starts with a flat project list. To group projects, open ThreadPalette's plugin settings, choose a **Parent project**, and enter its **Child project IDs**, separated by spaces or commas. Use `bb project list --json` to find the IDs. Children with running threads appear first. Within each group, children keep the order you entered.

The parent's **General Threads** section starts above its children. To move it below them, select the pencil beside the parent, set **General Threads position** to **Below projects**, and choose **Save**.

## Project appearance

Select the pencil beside a project. Switch between **Icon** and **Emoji** and watch the preview update as you edit.

<img src="screenshots/appearance.png" alt="The mobile editor with a rocket icon on the left and an emoji on the right. Reset, Cancel, and Save are visible in both views." width="782">

- **Icon** offers eight icons and an **Icon color** picker. **Emoji** offers 16 presets and a **Custom emoji** field for a single emoji from your keyboard.
- **Name color** and **Bold project name** change the sidebar label independently of the icon.
- In the full-screen mobile editor, scroll through the settings. **Reset**, **Cancel**, and **Save** stay at the bottom of the editor. **Reset** previews the project defaults. Choose **Save** to apply them or **Cancel** to discard your edits.

Your BB server shares saved appearance settings and the position of **General Threads** across connected devices. If you used an earlier version that stored colors and icons in the browser, open the updated sidebar in that browser to import them. If you have already saved or reset a project's appearance on the server, ThreadPalette skips that project during import.

## Home screen icon

<img src="assets/home-icon-192.png" alt="Two turquoise glass chat bubbles with ivory BB lettering on a plum background" width="96">

In Safari or Chrome, open ThreadPalette's plugin settings. Under **Home screen icon**, select **Add BB with this icon**. Keep the page with the new icon open while you add it:

- **iPhone:** In Safari, tap **Share > Add to Home Screen**. Enable **Open as Web App** if offered, then tap **Add**.
- **Android:** In Chrome, open the menu and choose **Add to Home screen > Install**. A browser shortcut can reopen the instructions page, where **Open BB** takes you to your workspace.

If you're already using BB from the Home Screen, the setting shows the address to open in Safari or Chrome. This flow supplies the artwork at installation time. Your phone manages any icon you have already installed.

To use your own artwork in a source build, replace `assets/home-icon-192.png` and `assets/home-icon-512.png` with square PNGs of those sizes, then [rebuild the plugin](#build-from-source). Both sizes should show the same design.

## iPhone notifications

Enable **Web notifications** in BB's **Push notifications** plugin settings. Both notification modes use this switch and respect the thread's notification level.

**While you're viewing BB in Safari**, a banner appears when another thread has a notification. Tap **Open chat** to go to that thread. With **Notify the device you're using first** enabled, BB can delay the banner by 90 seconds when you're working on another device. Reading the thread there cancels the delayed notice.

<img src="screenshots/foreground-banner.png" alt="A thread completion banner in BB with an Open chat button" width="400">

**To receive completion notifications on the lock screen**, open BB over HTTPS on an iPhone running iOS 17 or later.

1. In Safari, tap **Share > Add to Home Screen**. Turn on **Open as Web App** if Safari offers the option.
2. Open BB from its Home Screen icon. In ThreadPalette's plugin settings, tap **Turn on notifications**, then **Allow** when iOS asks.
3. To test delivery, lock your phone and let a turn finish in a thread whose effective notification level is **All**. Tap the notification to open the thread.

<img src="screenshots/iphone-notifications.png" alt="ThreadPalette settings on iPhone with the Turn on notifications button" width="400">

ThreadPalette sends the thread title and a completion notice to each subscribed iPhone, even while you're working on another device. To stop these notifications on one phone, tap **Turn off notifications** in ThreadPalette's settings on that phone.

## Build from source

```sh
git clone https://github.com/TeodorArg/bb-plugin-threadpalette.git
cd bb-plugin-threadpalette
npm ci
bb plugin build .
bb plugin install .
```

BB supplies React and the plugin SDK. ThreadPalette stores project settings in SQLite on the BB server, uses the web-push package for encrypted notifications, and applies BB's compact composer layout when the composer is collapsed in a wide chat pane.
