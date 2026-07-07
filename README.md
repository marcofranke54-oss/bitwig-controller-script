# Generic Bitwig MIDI Controller Script

A minimal starting point for a [Bitwig Studio](https://www.bitwig.com/) controller
script, built against the Bitwig Controller API (`loadAPI(18)`).

It currently does one thing: it logs every incoming MIDI message to the
Bitwig Studio Controller Script console, which makes it a handy base for
building support for a specific device.

## Installation

1. Locate your Bitwig Studio Controller Scripts folder:
   - macOS: `~/Documents/Bitwig Studio/Controller Scripts/`
   - Windows: `Documents\Bitwig Studio\Controller Scripts\`
2. Copy or symlink this repository into a subfolder there, e.g.:
   ```
   ln -s /path/to/bitwig-controller-script "~/Documents/Bitwig Studio/Controller Scripts/GenericController"
   ```
3. In Bitwig Studio, open **Settings > Controllers**, click **Add Controller**,
   and select "Generic MIDI Controller" under the "Community" vendor.
4. Assign your MIDI device's input/output ports.

## Features

- Logs every incoming MIDI message to the Controller Script console.
- Resets all track volumes to 0 dB (unity gain): send MIDI CC 20 (any
  channel, any value) from your controller.

## Development

- `GenericController.control.js` is the entry point Bitwig loads.
- Incoming MIDI messages are printed via `printMidi` so you can read them in
  the Controller Script console (**Settings > Controllers > Show Console**).
- See the [Bitwig Control Surface API docs](https://github.com/teotigraphix/Bitwig-Studio-API-Documentation)
  for the full API surface.
