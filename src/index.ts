import joplin from 'api';
import { MenuItemLocation, SettingItemType, ToolbarButtonLocation } from 'api/types';

const commandName = 'insertExpandCode';
const section = 'expandCode';
const expandIcon = 'fas fa-chevron-right';

function editorCommand(name: string, ...args: unknown[]) {
	return joplin.commands.execute('editor.execCommand', { name, args });
}

function escapeHtml(text: string) {
	return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function insertExpandCode() {
	const [summaryEnabled, summaryText, openByDefault, codeFenceEnabled] = await Promise.all([
		joplin.settings.value('summaryEnabled'),
		joplin.settings.value('summaryText'),
		joplin.settings.value('openByDefault'),
		joplin.settings.value('codeFenceEnabled'),
	]);
	const selection: string = await editorCommand('getSelection');
	if (typeof selection !== 'string') return;

	const start = await editorCommand('getCursor', 'from');
	const lines = [openByDefault ? '<details open>' : '<details>'];
	if (summaryEnabled) lines.push(`<summary>${escapeHtml(summaryText)}</summary>`);

	let closingFence = '';
	if (codeFenceEnabled) {
		let fenceLength = 3;
		for (const run of selection.match(/`+/g) || []) {
			fenceLength = Math.max(fenceLength, run.length + 1);
		}
		const fence = '`'.repeat(fenceLength);
		lines.push(fence);
		closingFence = fence;
	}
	const bodyLine = start.line + lines.length;
	let block = `${lines.join('\n')}\n${selection}`;
	if (!selection && closingFence) block += '\n';
	else if (selection && !selection.endsWith('\n')) block += '\n';
	if (closingFence) block += `${closingFence}\n`;
	block += '</details>';
	await editorCommand('replaceSelection', block);
	if (!selection) await editorCommand('setCursor', { line: bodyLine, ch: 0 });
	await joplin.commands.execute('editor.focus');
}

joplin.plugins.register({
	onStart: async () => {
		const { platform } = await joplin.versionInfo();
		if (platform !== 'desktop') return;

		await joplin.settings.registerSection(section, {
			label: 'Expand Section',
			iconName: expandIcon,
			description: 'Expand or collapse sections of your document. The plugin adds the [>] button in the editor toolbar to insert a collapsible section',
		});
		await joplin.settings.registerSettings({
			openByDefault: {
				value: false, type: SettingItemType.Bool, section, public: true,
				label: 'Show section content by default',
				description: 'On: new sections start expanded. Off: new sections start collapsed.',
			},
			summaryEnabled: {
				value: true, type: SettingItemType.Bool, section, public: true,
				label: 'Include a summary', description: 'Turn off to omit the summary element entirely.',
			},
			summaryText: {
				value: 'Add description ', type: SettingItemType.String, section, public: true,
				label: 'Summary text', description: 'May be blank. Used only when the summary is enabled.',
			},
			codeFenceEnabled: {
				value: true, type: SettingItemType.Bool, section, public: true,
				label: 'Include code fences', description: 'Turn off to insert the body as ordinary Markdown.',
			},
		});

		await joplin.commands.register({
			name: commandName,
			label: 'Insert expandable code',
			iconName: expandIcon,
			enabledCondition: 'markdownEditorPaneVisible && !richTextEditorVisible && oneNoteSelected && noteIsMarkdown',
			execute: insertExpandCode,
		});
		await joplin.views.toolbarButtons.create('expandCodeButton', commandName, ToolbarButtonLocation.EditorToolbar);
		await joplin.views.menuItems.create('expandCodeMenu', commandName, MenuItemLocation.Edit, {
			accelerator: 'CmdOrCtrl+Alt+E',
		});
	},
});
