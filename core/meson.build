project('onegit-git-plugin', 'cpp',
  version: '1.0.0',
  default_options: [
    'cpp_std=c++17',
    'warning_level=2',
  ]
)

# hs-http headers are installed in /usr/local/include
cpp = meson.get_compiler('cpp')
hs_http_inc = include_directories('/usr/local/include', '/usr/include')

if not cpp.has_header('hs-http/plugin_api.hpp', args: '-I/usr/local/include')
  error('hs-http headers not found. Install hs-http or place plugin_api.hpp in /usr/local/include/')
endif

# xxd to embed static assets as C headers (-n to fix symbol name)
xxd = find_program('xxd', required: true)

style_css_h = custom_target('style_css_h',
  input: 'scripts/style.css',
  output: 'style_css.h',
  command: [xxd, '-i', '-n', 'style_css', '@INPUT@'],
  capture: true,
)

enhance_js_h = custom_target('enhance_js_h',
  input: 'scripts/enhance.js',
  output: 'enhance_js.h',
  command: [xxd, '-i', '-n', 'enhance_js', '@INPUT@'],
  capture: true,
)

# Custom_target outputs go to build/; -I. (build dir) is auto-added by Meson
git_plugin = shared_library('git_plugin',
  'git_plugin.cpp',
  style_css_h,
  enhance_js_h,
  include_directories: hs_http_inc,
  name_prefix: '',
  install: true,
)
