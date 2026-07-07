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

function init()
{
   var midiIn = host.getMidiInPort(0);
   midiIn.setMidiCallback(onMidi);

   host.showPopupNotification("Generic MIDI Controller Initialized");
}

function onMidi(status, data1, data2)
{
   printMidi(status, data1, data2);
}

function exit()
{
}

function flush()
{
}
