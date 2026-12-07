# ThreadPalette

![BB 0.51.x](https://img.shields.io/badge/BB-0.51.x-5745A0) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=222222) ![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)

Pick a color or emoji for each project so you can spot it in the BB sidebar. Expand a project to see its threads, or scroll down to **All threads** to find conversations across projects, newest first. Unread threads are highlighted in both views.

[Install](#install) · [Sidebar controls](#sidebar-controls) · [Appearance settings](#appearance-settings) · [Build locally](#build-locally)

## Install

With BB 0.51.x installed, run:

```sh
bb plugin install git:https://github.com/TeodorArg/bb-plugin-threadpalette.git@v0.1.2
```

When ThreadPalette is active, the sidebar shows **Projects** above **All threads**. If you still see your previous layout, open **Settings > Appearance** and select **Projects and threads** for the thread list. You can also select it from the command line:

```sh
bb settings ui set sidebar.threadListProvider threadpalette/projects
```

## Sidebar controls

| In each project row | What it does |
| --- | --- |
| Chevron, project icon, or name | Expands or collapses the project's threads. |
| Pencil | Opens the appearance editor for this project. |
| Plus | Opens the composer for a new thread in this project. |

The all-threads list includes the project name beside each conversation. Both views omit hidden and archived threads. Threads are sorted by the date they were created.

## Appearance settings

The pencil opens a preview of the project icon and name.

| Setting | How to use it |
| --- | --- |
| **Icon** | Choose one of eight icons. Select the **Icon color** swatch to open your device's color picker. |
| **Emoji** | Choose from the palette or enter a single emoji in **Custom emoji**. |
| **Name color** | Select the swatch to set the project name's color independently of the icon. |
| **Bold project name** | Turn this on for bold text or off for the normal weight. |

Choose **Save** to apply the preview or **Cancel** to discard it. To restore all appearance settings for this project, choose **Reset**, then **Save**. BB saves your choices for each project on the server. Changes appear in other open clients and are there the next time you open the sidebar on your phone or desktop.

When updating from an older version, each browser imports its saved appearance the first time it opens the updated sidebar. If two devices have different settings for a project, the first import sets its initial appearance. Saving a new choice on either device updates both.

On a phone, the editor fills the screen. You can scroll through the options while the action buttons stay within reach.

<img src="screenshots/appearance.png" alt="Mobile editor showing an emoji palette, a project name color control, a bold checkbox, and the Save button" width="420">

## Other changes in BB

The composer uses BB's compact layout when collapsed. In iPhone Safari, BB can also show an in-page banner for another conversation while the page is visible. Banners use web notices from BB's push-notifications plugin when browser notification permission has not been granted.

## Build locally

```sh
git clone https://github.com/TeodorArg/bb-plugin-threadpalette.git
cd bb-plugin-threadpalette
bb plugin build .
bb plugin install .
```

Created by [TeodorArg](https://github.com/TeodorArg).
