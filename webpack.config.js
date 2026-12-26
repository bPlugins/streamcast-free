const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const ESLintPlugin = require( 'eslint-webpack-plugin' );
const TerserPlugin = require( 'terser-webpack-plugin' );
const webpack = require( 'webpack' );
const path = require( 'path' );

const plugins = defaultConfig.plugins.filter( ( p ) => {
	if (
		Object.values( p ).length === 2 &&
		Object.values( p )?.[ 1 ].filename &&
		Object.values( p )?.[ 1 ].filename === '[name]-rtl.css'
	) {
		return false;
	}
	return true;
} );

// Shared styles (bpl-tools) @import Google Fonts. WordPress.org does not allow loading fonts from Google without
// consent, so the import is removed from every CSS file this plugin ships; the dashboard falls back to system fonts.
class StripRemoteFontImports {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap("StripRemoteFontImports", (compilation) => {
      const { Compilation, sources } = compiler.webpack;
      compilation.hooks.processAssets.tap({ name: "StripRemoteFontImports", stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, (assets) => {
        Object.keys(assets).filter((name) => name.endsWith(".css")).forEach((name) => {
          const css = assets[name].source().toString();
          const cleaned = css.replace(/@import\s+url\(\s*["']?https?:\/\/fonts\.(googleapis|gstatic)\.com[^)]*\)\s*;?/g, "");
          if (cleaned !== css) {
            compilation.updateAsset(name, new sources.RawSource(cleaned));
          }
        });
      });
    });
  }
}

// Immer's minified error message points to a bit.ly short link. The built files point to the same page on GitHub
// instead, so no URL shortener is shipped.
class ReplaceShortLinks {
	apply( compiler ) {
		compiler.hooks.thisCompilation.tap( 'ReplaceShortLinks', ( compilation ) => {
			const { Compilation, sources } = compiler.webpack;
			compilation.hooks.processAssets.tap( { name: 'ReplaceShortLinks', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, ( assets ) => {
				Object.keys( assets ).filter( ( name ) => name.endsWith( '.js' ) ).forEach( ( name ) => {
					const js = assets[ name ].source().toString();
					const cleaned = js.replace( /https:\/\/bit\.ly\/3cXEKWf/g, 'https://github.com/immerjs/immer/blob/main/src/utils/errors.ts' );
					if ( cleaned !== js ) {
						compilation.updateAsset( name, new sources.RawSource( cleaned ) );
					}
				} );
			} );
		} );
	}
}

// The bpl-tools dashboard icons include a crown and a padlock. In this plugin's build every import of
// bpl-tools/Admin/utils/icons gets src/admin-dashboard/utils/adminIcons.js instead, a copy without those two (an arrow
// and a shield take their place). bpl-tools itself is not changed.
const BPL_ADMIN_ICONS = path.resolve( __dirname, '../bpl-tools/Admin/utils/icons' );
const freeDashboardIcons = new webpack.NormalModuleReplacementPlugin( /utils\/icons(\.js)?$/, ( resource ) => {
	if ( resource.context && path.resolve( resource.context, resource.request ).replace( /\.js$/, '' ) === BPL_ADMIN_ICONS ) {
		resource.request = path.resolve( __dirname, 'src/admin-dashboard/utils/adminIcons.js' );
	}
} );

// Removes the Google Fonts address and "Unlock" wording from this plugin's copy of the bpl-tools code (see the loader).
const freeTextRule = {
	test: /\.js$/,
	include: require( 'path' ).resolve( __dirname, '../bpl-tools' ),
	enforce: 'pre',
	use: [ require.resolve( './bin/free-text-loader.js' ) ],
};

// The block editor bundle loads on every editor screen. The bpl-tools class names in it (bPlButton, bPlColor...)
// get a "streamcast-" prefix in both its CSS and its JS, so they cannot clash with other plugins that use another
// bpl-tools version. bpl-tools itself is not changed.
class PrefixEditorLibraryClasses {
	apply( compiler ) {
		compiler.hooks.thisCompilation.tap( 'PrefixEditorLibraryClasses', ( compilation ) => {
			const { Compilation, sources } = compiler.webpack;
			compilation.hooks.processAssets.tap( { name: 'PrefixEditorLibraryClasses', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 2 }, ( assets ) => {
				Object.keys( assets ).filter( ( name ) => /^index(-rtl)?\.(js|css)$/.test( name ) ).forEach( ( name ) => {
					const code = assets[ name ].source().toString();
					const prefixed = code.replace( /(^|[^\w-])bPl([A-Z][\w-]*)/g, '$1streamcast-bPl$2' );
					if ( prefixed !== code ) {
						compilation.updateAsset( name, new sources.RawSource( prefixed ) );
					}
				} );
			} );
		} );
	}
}

// Every *.asset.php file starts with an ABSPATH check, like the plugin's other PHP files.
class GuardAssetPhp {
	apply( compiler ) {
		compiler.hooks.thisCompilation.tap( 'GuardAssetPhp', ( compilation ) => {
			const { Compilation, sources } = compiler.webpack;
			compilation.hooks.processAssets.tap( { name: 'GuardAssetPhp', stage: Compilation.PROCESS_ASSETS_STAGE_REPORT }, ( assets ) => {
				Object.keys( assets ).filter( ( name ) => name.endsWith( '.asset.php' ) ).forEach( ( name ) => {
					const php = assets[ name ].source().toString();
					if ( php.startsWith( '<?php return' ) ) {
						compilation.updateAsset( name, new sources.RawSource( php.replace( '<?php return', "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } return" ) ) );
					}
				} );
			} );
		} );
	}
}

module.exports = {
	...defaultConfig,
	module: {
		...defaultConfig.module,
		rules: [ freeTextRule, ...defaultConfig.module.rules ],
	},
	entry: {
		...defaultConfig.entry(),
		'admin-post': './src/admin-dashboard/post.js',
		'admin-dashboard': './src/admin-dashboard/admin.js',
	},
	// The shared bpl-tools code has its own older copies of these libraries; use this plugin's versions everywhere.
	resolve: {
		...defaultConfig.resolve,
		alias: {
			...( defaultConfig.resolve && defaultConfig.resolve.alias ),
			immer: require( 'path' ).resolve( __dirname, 'node_modules/immer' ),
			'react-router-dom': require( 'path' ).resolve( __dirname, 'node_modules/react-router-dom' ),
		},
	},
	plugins: [ ...plugins, new StripRemoteFontImports(), new GuardAssetPhp(), new ReplaceShortLinks(), new PrefixEditorLibraryClasses(), freeDashboardIcons ],
	optimization: {
		// Webpack's default minifier, but keep library licence banners and the "translators:" comments.
		minimizer: [ new TerserPlugin( { terserOptions: { format: { comments: /translators:|@license|@preserve|^!/i } } } ) ],
	},
};
