const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Sin,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Cnds.CompareVar
	];
};
self.C3_JsPropNameTable = [
	{Senóide: 0},
	{vamp: 0},
	{Plataforma: 0},
	{nora: 0},
	{limbo: 0},
	{livro: 0},
	{frasco: 0},
	{Sólido: 0},
	{plataformaFixa1: 0},
	{plataformaquisemexe: 0},
	{good: 0},
	{Âncora: 0},
	{pontos: 0},
	{anao: 0},
	{Cenariomds: 0},
	{contagempontos: 0}
];

self.InstanceType = {
	vamp: class extends self.ISpriteInstance {},
	nora: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	livro: class extends self.ISpriteInstance {},
	frasco: class extends self.ISpriteInstance {},
	plataformaFixa1: class extends self.ISpriteInstance {},
	plataformaquisemexe: class extends self.ISpriteInstance {},
	good: class extends self.ITextInstance {},
	pontos: class extends self.ITextInstance {},
	anao: class extends self.ITextInstance {},
	Cenariomds: class extends self.ISpriteInstance {}
}