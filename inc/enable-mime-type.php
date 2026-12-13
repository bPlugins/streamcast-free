<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

// Allow radio playlist files (.pls and .m3u8) in the media library.
function streamcast_mime_types( $mimes ) {
	$mimes['pls']  = 'audio/x-scpls';
	$mimes['m3u8'] = 'application/vnd.apple.mpegurl';

	return $mimes;
}
add_filter( 'upload_mimes', 'streamcast_mime_types' );

/**
 * Accept a .pls or .m3u8 upload only when the file really is a playlist.
 *
 * WordPress cannot detect the type of these text files, so this checks the content instead: a .pls file starts
 * with "[playlist]" and an .m3u8 file with "#EXTM3U", and neither may contain HTML, SVG or PHP.
 *
 * @param array       $data      Values found by WordPress (ext, type, proper_filename).
 * @param string      $file      Full path to the uploaded file.
 * @param string      $filename  Name of the file.
 * @param array|null  $mimes     Allowed mime types.
 * @param string|bool $real_mime Mime type found from the content.
 * @return array
 */
function streamcast_check_playlist_upload( $data, $file, $filename, $mimes, $real_mime = null ) {
	// WordPress already found a valid type: nothing to change.
	if ( ! empty( $data['ext'] ) && ! empty( $data['type'] ) ) {
		return $data;
	}

	$ext = strtolower( (string) pathinfo( (string) $filename, PATHINFO_EXTENSION ) );
	$playlists = array(
		'pls'  => array( 'type' => 'audio/x-scpls', 'start' => '[playlist]' ),
		'm3u8' => array( 'type' => 'application/vnd.apple.mpegurl', 'start' => '#EXTM3U' ),
	);
	if ( ! isset( $playlists[ $ext ] ) || ! is_string( $file ) || ! is_readable( $file ) ) {
		return $data;
	}

	// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- the local temporary upload file.
	$head = (string) file_get_contents( $file, false, null, 0, 1024 );
	$head = ltrim( preg_replace( '/^\xEF\xBB\xBF/', '', $head ) );

	if ( 0 !== stripos( $head, $playlists[ $ext ]['start'] ) || preg_match( '/<\s*(script|html|svg|\?php|\?=|iframe|object|embed)/i', $head ) ) {
		return $data;
	}

	return array(
		'ext'             => $ext,
		'type'            => $playlists[ $ext ]['type'],
		'proper_filename' => false,
	);
}
add_filter( 'wp_check_filetype_and_ext', 'streamcast_check_playlist_upload', 10, 5 );
