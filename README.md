# ThreadPalette

![Requires BB 0.51.x](https://img.shields.io/badge/BB-0.51.x-5745A0) ![Project settings sync across devices](https://img.shields.io/badge/project_settings-synced-167D72)

Give each project its own icon or emoji in the BB sidebar. Group related projects under one parent and collapse **General Threads** to keep the child projects in view. **All threads** lists conversations across projects, newest first.

<img src="screenshots/sidebar.png" alt="Orbit Studio expanded in the sidebar, with General Threads below its two child projects" width="520">

[Install](#install) · [Sidebar controls](#sidebar-controls) · [Group related projects](#group-related-projects) · [Project appearance](#project-appearance) · [Build from source](#build-from-source)

## Install

Run this command on the machine that hosts your BB server:

```sh
bb plugin install git:https://github.com/TeodorArg/bb-plugin-threadpalette.git@v0.2.0
```

Open the sidebar. If you see **Projects** above **All threads**, ThreadPalette is active. To switch from another layout, open **Settings > Appearance**. Under **Interface**, set **Sidebar thread list** to **Projects and threads**. You can also select it with the BB CLI:

```sh
bb settings ui set sidebar.threadListProvider threadpalette/projects
```

## Sidebar controls

| Select | What happens |
| --- | --- |
| Project name, icon, or chevron | Expands or collapses that project's threads. |
| **General Threads** | Expands or collapses the parent project's conversations. Child projects stay in place. |
| Pencil | Opens **Project appearance** for that project. |
| Plus | Opens the composer for a new thread in that project. |

Both lists highlight unread conversations, omit hidden and archived threads, and sort threads by creation time. **All threads** also shows the project name beside each conversation.

## Group related projects

By default, projects appear in a flat list. To group them, open ThreadPalette's plugin settings and choose a **Parent project**. In **Child project IDs**, enter the IDs of its children in the order you want them to appear, separated by spaces or commas. To find project names and IDs, run `bb project list --json`.

Expand the parent in the sidebar. Its own conversations appear under **General Threads**, above the child projects by default. To move them below the children, select the pencil beside the parent, set **General Threads position** to **Below projects**, and choose **Save**. Choose **Above projects** to move them back.

## Project appearance

Select the pencil beside a project. The preview at the top shows how its icon and name will look together.

| Control | What you can change |
| --- | --- |
| **Icon** | Pick one of eight icons. Select the **Icon color** swatch to open your device's color picker. |
| **Emoji** | Choose one of 16 emoji or enter one from your keyboard in **Custom emoji**. |
| **Name color** | Set the text color independently of the icon. |
| **Bold project name** | Turn bold text on or off for this project. |

Choose **Save** to apply the preview or **Cancel** to discard it. To restore this project's defaults, select **Reset**, then **Save**.

On a phone, the editor fills the screen. The options scroll while the action buttons stay in reach.

<img src="screenshots/appearance.png" alt="Mobile Project appearance editor with General Threads position set to Below projects" width="340">

### Using more than one device

Your BB server stores each project's appearance and the saved position of General Threads. A change you save on your phone also appears on desktops and other clients connected to that server.

If you used a version that stored colors and icons in the browser, open the updated sidebar in that browser to import them. ThreadPalette imports a project's browser settings only if the server has no saved settings or reset for that project.

## Other changes in BB

- **Composer:** BB uses its compact layout when the composer is collapsed, including in wide chat panes.
- **iPhone Safari:** While BB is visible, a banner can take you to another thread that has a notification. This uses web notices from BB's push-notifications plugin when browser notification permission has not been granted.

## Build from source

ThreadPalette is written in JavaScript and CSS. BB provides the plugin SDK and React runtime, and its CLI builds the plugin without a separate package install. Project settings are stored in the plugin's SQLite database on the BB server.

```sh
git clone https://github.com/TeodorArg/bb-plugin-threadpalette.git
cd bb-plugin-threadpalette
bb plugin build .
bb plugin install .
```

Created by [TeodorArg](https://github.com/TeodorArg).
