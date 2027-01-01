# Expand Section

Expand Section is a Joplin plugin for creating clean, collapsible sections directly in the Markdown editor. It helps organize long notes, tutorials, commands, configuration examples, and other content that is easier to review when it can be expanded or collapsed.

Select text and insert a section around it, or place the cursor in an empty location to create a new section. The plugin is available from the editor toolbar and the Edit menu.

**Use:** **Edit > Insert expandable code**

## Configuration

Open **Tools > Options > Expand Section** to customize how new sections are created:

![Expand Section settings](images/settings.png)

### Option: Show section content by default

Choose whether new sections start collapsed or expanded.

**Collapsed by default**

![A collapsed expandable section](images/collapsed.png)

**Expanded by default**

![An expanded expandable section](images/expanded.png)

### Option: Include a summary

Add a visible, clickable summary above the section content. Disable this option to omit the summary element entirely.

![Expandable section with the summary enabled](images/summary-enabled.png)


### Option: Summary text

Customize the text displayed in the summary. The text is HTML-escaped and may be left blank.

**Custom summary**

![Section with custom summary text](images/custom-summary.png)

**Summary removed**

![Section with the summary disabled](images/summary-removed.png)

### Option: Include code fences

Wrap the section body in Markdown code fences to create a dedicated code block. Disable code fences to insert the section body as ordinary Markdown.

**With code fences**

![Expandable section with code fences](images/code-fences.png)

**Without code fences**

![Expandable section with ordinary Markdown](images/without-code-fences.png)
