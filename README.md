# ThreadPalette

ThreadPalette groups related projects in the BB sidebar and keeps pinned threads first in each list. Give each project an icon or emoji. Get iPhone alerts for starts, finishes and structured input requests during turns you start in a main thread. The plugin interface is available in English and Russian.

**Requires BB >=0.51.0.** [Install](#install) · [Sidebar](#sidebar) · [Project appearance](#project-appearance) · [Home screen icon](#home-screen-icon) · [iPhone notifications](#iphone-notifications)

<img src="screenshots/sidebar.png" alt="A running thread under Atlas Mobile and two threads under General Threads, each group marked by a vertical guide" width="500">

## Install

Run this command on the machine that hosts BB:

```sh
bb plugin install git:https://github.com/TeodorArg/bb-plugin-threadpalette.git@v0.8.3
```

In **Settings > Appearance > Interface**, set **Sidebar thread list** to **Projects and threads**. You can also select it from the command line:

```sh
bb settings ui set sidebar.threadListProvider threadpalette/projects
```

### Choose a language

In **Settings > Plugins > ThreadPalette**, find **Language / Язык** under **Configuration** and choose **English** (default) or **Русский**. This setting applies across devices connected to the same BB server. It changes ThreadPalette's sidebar, appearance editor and iPhone notification controls. BB menus, project names and thread titles keep their own language.

In the same **Configuration** section, enable **Show provider and branch below thread titles / Показывать провайдера и ветку под названием треда** to show the thread's provider and branch below its title. It is off by default. When enabled, missing provider or branch values are omitted, so no empty detail line appears.

## Sidebar

A project with a running thread moves to the top of its group and opens automatically. If it belongs to a parent project, the parent opens too. Click the project name to expand or collapse it yourself. That choice lasts until the sidebar reloads.

| Control | What it does |
| --- | --- |
| **All threads** | Shows or hides conversations across projects, with pinned threads first and the project name beside each thread. |
| **General Threads** | Shows or hides a parent project's own conversations. Its child projects stay in view. |
| Pencil beside a project | Opens **Project appearance**. |
| Plus beside a project | Opens the composer for a new thread in that project. |

Pin a thread from its actions menu to place it under **Pinned threads** at the top of each list it belongs to: **All threads**, a standalone project, a grouped child project, or the parent's **General Threads**. Each **Pinned threads** group starts expanded and can be collapsed independently. Pinned titles are yellow with a pin icon in light and dark themes. They keep normal font weight, even when unread. Unpinning removes the pin styling and returns the thread to its usual position. **All threads** uses the same indentation and guide lines as the project tree.

**All threads**, **General Threads**, and each project (including grouped child projects) show up to 10 threads at first. Pinned and unpinned threads share this limit. Collapsing **Pinned threads** hides its rows and shows up to 10 already loaded unpinned threads instead. In a longer list, select the outlined **Show more...** button below the last visible thread to see the rest. Collapse and reopen the list or a project that contains it to return to the first 10.

BB builds that support paged plugin sidebars send a first page of up to 10 threads for each open list. A separate request supplies pinned thread trees and up to one ordinary thread tree, so pins can appear even when they are outside that page. Only pinned rows from this extra response are added to their corresponding lists. This request remains active for open project lists when **All threads** is closed. **Show more** requests the rest of the list. On BB 0.51, BB sends the full list when the sidebar loads and ThreadPalette limits the rows shown.

Select **Archive old threads** at the bottom of the sidebar to review threads last updated more than 48 hours ago. ThreadPalette checks eligibility before showing the count and again when you confirm. It skips pinned threads, recently updated threads, threads reporting work in progress, threads with open terminal sessions, and targets of enabled automations across projects. It also skips an ancestor if archiving it could reach a protected related thread, including a hidden thread. A target with a damaged automation record is kept when its enabled state cannot be established. If ThreadPalette cannot check threads, terminals or automations, it does not proceed. Safe old related threads can qualify. If the selection shrinks, review the new count and confirm again. The check and archive are not atomic, so thread or automation state can change before BB processes the request. BB offers **Undo** after archiving.

ThreadPalette also checks automation targets before archiving from a thread's sidebar actions menu or right-click menu. This individual action does not apply the 48-hour bulk cutoff. Archive controls elsewhere in BB do not use ThreadPalette's check. The check and archive are not atomic.

The age cutoff does not establish that a task is finished. Archiving keeps the conversation available in BB; it does not automatically copy its contents to a task board or specification.

In each list, pinned threads precede unpinned threads; each part keeps its existing thread order. Unread threads are highlighted. Hidden and archived threads are omitted.

When the provider and branch setting is enabled, each thread row can show `providerId` and the environment branch name below the title. Long details are truncated to fit the sidebar.

### Group related projects

ThreadPalette starts with a flat project list. To group projects, open its settings, choose a **Parent project / Родительский проект**, and enter the **Child project IDs / ID подпроектов**, separated by spaces or commas. Use `bb project list --json` to find the IDs. Children with running threads appear first. Within each group, children keep the order you entered.

The parent's **General Threads** section starts above its children. To move it below them, select the pencil beside the parent, set **General Threads position** to **Below projects**, and choose **Save**.

## Project appearance

Select the pencil beside a project. Switch between **Icon** and **Emoji** and watch the preview update as you edit.

<img src="screenshots/appearance.png" alt="The mobile appearance editor in English with a rocket icon, and in Russian with the rocket emoji selected." width="782">

- **Icon** offers eight icons and an **Icon color** picker. **Emoji** offers 16 presets and a **Custom emoji** field for a single emoji from your keyboard.
- **Name color** and **Bold project name** change the sidebar label independently of the icon.
- In the full-screen mobile editor, scroll through the settings. **Reset**, **Cancel**, and **Save** stay at the bottom of the editor. **Reset** previews the project defaults. Choose **Save** to apply them or **Cancel** to discard your edits.

Your BB server shares saved appearance settings and the position of **General Threads** across connected devices. If you used an earlier version that stored colors and icons in the browser, open the updated sidebar in that browser to import them. If you have already saved or reset a project's appearance on the server, ThreadPalette skips that project during import.

## Home screen icon

<img src="assets/home-icon-192.png" alt="Two turquoise glass chat bubbles with ivory BB lettering on a plum background" width="96">

Open ThreadPalette's settings in your phone's browser. Under **Home screen icon**, choose **Add BB with this icon**. If BB is already open as a standalone web app, copy the link shown there and open it in Safari or Chrome.

- **iPhone:** In Safari, tap **Share > Add to Home Screen**, then **Add**. Leave **Open as Web App** enabled if offered.
- **Android:** In Chrome, open **More > Install and create shortcut > Install** and follow the prompts. [Chrome instructions](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en)

The new icon opens the same BB installation. Your phone manages shortcuts you have already added.

## iPhone notifications

ThreadPalette notifies you when a turn you start in a main thread begins, finishes, or opens a structured input request. These alerts appear as banners while you view BB in Safari on iPhone, or as push notifications from the installed Home Screen web app. Ordinary questions written in an agent's reply do not count as structured input requests.

Only visible, unarchived main threads qualify. A new turn started automatically by a reminder or child report is excluded. Later assistant messages and child reports during a user-started turn do not disable its input or finish alerts. Child threads and threads managed by another thread, including parallel agent work and reminders, are excluded from both modes even if notifications are explicitly enabled for them.

### Notification preferences

Enable **Web notifications** in BB's **Push notifications** plugin settings. For the main thread's effective notification level, **All** allows starts, finishes and structured input requests; **Input only** allows structured input requests; **Muted** disables these alerts. BB's native notification settings are independent: choosing **Muted** for child threads there is a separate user preference. ThreadPalette does not change that preference or suppress BB's other notification channels.

### Banners in Safari

While you're viewing BB in Safari on iPhone, a banner appears for an eligible main-thread event in another thread. Tap **Open chat** to go to that thread. BB's existing failure notices can also appear for eligible main threads.

With **Notify the device you're using first** enabled, BB can delay finish, input-request and failure banners by 90 seconds when you're working on another device. Reading the thread there cancels the delayed notice. Start banners are immediate. This delay does not apply to ThreadPalette's lock-screen push.

All ThreadPalette alerts, including iPhone push, start alerts and delayed Safari banners, use the thread's latest identifiable turn when checked. A newer turn can affect whether an earlier event produces an alert.

<img src="screenshots/foreground-banner.png" alt="A thread completion banner in BB with an Open chat button" width="400">

### Lock-screen push

Open BB over HTTPS on an iPhone running iOS 17 or later.

1. In Safari, tap **Share > Add to Home Screen**. Turn on **Open as Web App** if Safari offers the option.

   <img src="screenshots/iphone-notifications.png" alt="ThreadPalette settings instructing iPhone users to add BB to the Home Screen and open it from its icon" width="400">

2. Open BB from its Home Screen icon. In ThreadPalette's plugin settings, tap **Turn on notifications**, then **Allow** when iOS asks.
3. To try delivery, lock your phone and start or finish a turn in a main thread whose effective notification level is **All**. Tap the notification to open the thread.

ThreadPalette sends the thread title and event notice to each subscribed iPhone, even while you're working on another device. To stop these push notifications on one phone, tap **Turn off notifications** in ThreadPalette's settings on that phone.

## Build from source

```sh
git clone --branch v0.8.3 https://github.com/TeodorArg/bb-plugin-threadpalette.git
cd bb-plugin-threadpalette
npm ci
bb plugin build .
bb plugin install .
```

BB supplies React and the plugin SDK. ThreadPalette stores project settings in SQLite on the BB server, uses the web-push package for encrypted notifications, and applies BB's compact composer layout when the composer is collapsed in a wide chat pane.
