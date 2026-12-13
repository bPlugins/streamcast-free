const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const ESLintPlugin = require( 'eslint-webpack-plugin' );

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

// Removes the Google Fonts address and "Unlock" wording from this plugin's copy of the bpl-tools code (see the loader).
const freeTextRule = {
	test: /\.js$/,
	include: require( 'path' ).resolve( __dirname, '../bpl-tools' ),
	enforce: 'pre',
	use: [ require.resolve( './bin/free-text-loader.js' ) ],
};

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
	plugins: [ ...plugins, new StripRemoteFontImports(), new GuardAssetPhp() ],
	optimization: {},
};
