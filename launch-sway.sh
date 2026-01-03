#!/bin/bash

export XDG_RUNTIME_DIR=/run/user/$(id -u)
export XDG_CURRENT_DESKTOP=sway

if [ ! -d "$XDG_RUNTIME_DIR" ]; then
	sudo mkdir -p /run/user/$(id -u)
	sudo chown $USER:$USER /run/user/$(id -u)
fi
export WAYLAND_DISPLAY=wayland-0

export $(dbus-launch --sh-syntax --exit-with-session)
sway

