loadAPI(18);

host.setShouldFailOnDeprecatedUse(true);
host.defineController(
   "Community",
   "Generic MIDI Controller",
   "0.1.0",
   "a1b2c3d4-e5f6-4a1b-9c2d-1234567890ab",
   "Your Name"
);
host.defineMidiPorts(1, 1);

var NUM_TRACKS = 128;

// Send this CC (any channel, any value) to reset every track's volume to 0 dB.
var RESET_VOLUMES_CC = 20;

// 0 dB sits at this point on the track volume fader's normalized [0..1] range,
// since the fader spans -inf..+6 dB rather than -inf..0 dB.
var UNITY_GAIN_NORMALIZED = 127 / 161;

var trackBank;

function init()
{
   var midiIn = host.getMidiInPort(0);
   midiIn.setMidiCallback(onMidi);

   trackBank = host.createMainTrackBank(NUM_TRACKS, 0, 0);

   host.showPopupNotification("Generic MIDI Controller Initialized");
}

function onMidi(status, data1, data2)
{
   printMidi(status, data1, data2);

   var isControlChange = (status & 0xF0) === 0xB0;
   if (isControlChange && data1 === RESET_VOLUMES_CC)
   {
      resetAllTrackVolumesToUnity();
   }
}

function resetAllTrackVolumesToUnity()
{
   for (var i = 0; i < trackBank.getSizeOfBank(); i++)
   {
      trackBank.getItemAt(i).volume().set(UNITY_GAIN_NORMALIZED);
   }
   host.showPopupNotification("All track volumes reset to 0 dB");
}

function exit()
{
}

function flush()
{
}
