from pathlib import Path
import sys

import numpy as np
import pygame


WEB_BUILD = sys.platform == "emscripten"


class AudioManager:
    """Procedural effects plus packaged cockpit voice warnings."""

    def __init__(self):
        self.enabled = False
        self.voice_last_play_ms = {}
        self.effect_last_play_ms = {}
        self.voice_priority = 0

        try:
            if not pygame.mixer.get_init():
                # A larger WebAudio buffer prevents crackling/repeated fragments
                # when the browser briefly stalls. Desktop keeps lower latency.
                pygame.mixer.init(
                    frequency=24000 if WEB_BUILD else 44100,
                    size=-16,
                    channels=2,
                    buffer=2048 if WEB_BUILD else 512,
                )
            pygame.mixer.set_num_channels(max(14, pygame.mixer.get_num_channels()))
            self.enabled = True
        except Exception as exc:
            print(f"Audio init warning: {exc}")
            return

        self.sounds = {}
        self.channels = {}
        self._create_sounds()
        self._load_voice_warnings()

    def _create_sounds(self):
        mixer_init = pygame.mixer.get_init()
        sample_rate = int(mixer_init[0]) if mixer_init else (24000 if WEB_BUILD else 44100)

        # 1. GX-20 cannon: sharp crack, mechanical thump and short gas tail.
        duration = 0.13
        t = np.linspace(0, duration, int(sample_rate * duration), False)
        noise = np.random.uniform(-1.0, 1.0, len(t))
        crack = noise * np.exp(-t * 55.0)
        thump = np.sin(2 * np.pi * 92 * t) * np.exp(-t * 24.0)
        metallic = np.sin(2 * np.pi * 1750 * t) * np.exp(-t * 42.0)
        cannon_wave = crack * 0.74 + thump * 0.58 + metallic * 0.18
        self.sounds["cannon"] = self._make_sound(cannon_wave * 0.88)

        # 2. Missile launch
        duration = 0.8
        t = np.linspace(0, duration, int(sample_rate * duration), False)
        pop_env = np.exp(-t * 30)
        pop_noise = np.random.uniform(-1.0, 1.0, len(t)) * pop_env * 0.9
        motor_env = np.clip(t / 0.08, 0, 1) * np.exp(-t * 2.5)
        r_noise = np.random.uniform(-1.0, 1.0, len(t))
        hiss = np.sin(2 * np.pi * 3500 * t) * 0.2
        rumble = np.sin(2 * np.pi * (180 + 300 * np.exp(-t * 3)) * t) * 0.4
        missile_wave = pop_noise + (r_noise * 0.7 + hiss + rumble) * motor_env * 0.85
        self.sounds["missile_launch"] = self._make_sound(missile_wave)

        # 3. Lock-on seeking beep
        t = np.linspace(0, 0.08, int(sample_rate * 0.08), False)
        beep = np.sin(2 * np.pi * 950 * t) * np.exp(-t * 15)
        self.sounds["lock_seeking"] = self._make_sound(beep * 0.35)

        # 4. Solid lock-on tone
        t = np.linspace(0, 0.12, int(sample_rate * 0.12), False)
        solid_tone = np.sin(2 * np.pi * 1450 * t)
        self.sounds["lock_solid"] = self._make_sound(solid_tone * 0.45)

        # 5. Missile warning alarm
        t = np.linspace(0, 0.12, int(sample_rate * 0.12), False)
        siren = (np.sin(2 * np.pi * 1800 * t) + np.sin(2 * np.pi * 2500 * t)) * 0.5
        self.sounds["warning"] = self._make_sound(siren * 0.5)

        # 6. Missile impact / small explosion.
        t = np.linspace(0, 0.9, int(sample_rate * 0.9), False)
        noise = np.random.uniform(-1.0, 1.0, len(t))
        lowpass = np.sin(2 * np.pi * 70 * t)
        envelope = np.exp(-t * 3.5)
        explosion_wave = (noise * 0.78 + lowpass * 0.55) * envelope * 0.86
        self.sounds["explosion"] = self._make_sound(explosion_wave)

        # Enemy aircraft destruction: initial blast, heavy rumble and delayed
        # structural break-up so a confirmed kill sounds distinct from an impact.
        duration = 1.55
        t = np.linspace(0, duration, int(sample_rate * duration), False)
        blast_noise = np.random.uniform(-1.0, 1.0, len(t))
        blast = blast_noise * np.exp(-t * 4.0)
        rumble = (
            0.75 * np.sin(2 * np.pi * 48 * t)
            + 0.42 * np.sin(2 * np.pi * 83 * t)
        ) * np.exp(-t * 2.1)
        breakup_env = np.exp(-np.abs(t - 0.38) * 28.0) + 0.75 * np.exp(-np.abs(t - 0.66) * 24.0)
        breakup = np.random.uniform(-1.0, 1.0, len(t)) * breakup_env
        kill_wave = blast * 0.82 + rumble * 0.72 + breakup * 0.42
        self.sounds["kill_explosion"] = self._make_sound(kill_wave * 0.92)

        # 7. Flare/chaff dispenser: ejector pop followed by a bright pyrotechnic hiss.
        duration = 0.34
        t = np.linspace(0, duration, int(sample_rate * duration), False)
        pop = np.sin(2 * np.pi * 145 * t) * np.exp(-t * 38.0)
        click = np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 60.0)
        hiss_noise = np.random.uniform(-1.0, 1.0, len(t))
        hiss_env = np.clip(t / 0.025, 0.0, 1.0) * np.exp(-t * 9.0)
        flare_wave = pop * 0.68 + click * 0.24 + hiss_noise * hiss_env * 0.44
        self.sounds["flare"] = self._make_sound(flare_wave * 0.86)

        # 8. Reload click-clack
        t = np.linspace(0, 0.35, int(sample_rate * 0.35), False)
        click1 = np.exp(-np.abs(t - 0.05) * 80) * np.sin(2 * np.pi * 1200 * t)
        click2 = np.exp(-np.abs(t - 0.20) * 80) * np.sin(2 * np.pi * 800 * t)
        self.sounds["reload"] = self._make_sound((click1 + click2) * 0.7)

        # 9. Enemy radar-lock warning tone
        t = np.linspace(0, 0.22, int(sample_rate * 0.22), False)
        lock_env = np.sin(np.pi * np.clip(t / 0.22, 0.0, 1.0)) ** 2
        radar_wave = (
            np.sin(2 * np.pi * 1050 * t)
            + 0.65 * np.sin(2 * np.pi * 1480 * t)
        ) * lock_env * 0.32
        self.sounds["enemy_lock"] = self._make_sound(radar_wave)

        # 10. Low-altitude warning tone
        duration = 0.62
        t = np.linspace(0, duration, int(sample_rate * duration), False)
        gate = ((t % 0.20) < 0.12).astype(np.float32)
        freq = np.where((t % 0.40) < 0.20, 620.0, 880.0)
        phase = 2 * np.pi * np.cumsum(freq) / sample_rate
        self.sounds["altitude_warning"] = self._make_sound(np.sin(phase) * gate * 0.48)

        # 11. Afterburner continuous roar
        duration = 1.5
        t = np.linspace(0, duration, int(sample_rate * duration), False)
        # Periodic noise is seamless at the loop boundary; raw random noise
        # produces an audible click or "skipping record" effect in browsers.
        ab_noise = self._periodic_noise(len(t), 24, 420, 24, seed=27)
        ab_rumble = (
            0.60 * np.sin(2 * np.pi * 58 * t)
            + 0.35 * np.sin(2 * np.pi * 116 * t)
            + 0.18 * np.sin(2 * np.pi * 1850 * t)
        )
        self.sounds["afterburner"] = self._make_sound((ab_noise * 0.42 + ab_rumble) * 0.42)

        # Explicit mixer channels. Voice gets its own high-priority channel.
        self.channels["engine"] = pygame.mixer.Channel(0)
        self.channels["warning"] = pygame.mixer.Channel(1)
        self.channels["lock"] = pygame.mixer.Channel(2)
        self.channels["sfx"] = pygame.mixer.Channel(3)
        self.channels["altitude"] = pygame.mixer.Channel(4)
        self.channels["enemy_lock"] = pygame.mixer.Channel(5)
        self.channels["afterburner"] = pygame.mixer.Channel(6)
        self.channels["voice"] = pygame.mixer.Channel(7)
        # Dedicated weapon/effect channels keep rapid cannon fire and dispenser
        # sounds audible even while engine, warning and voice channels are busy.
        self.channels["cannon_a"] = pygame.mixer.Channel(8)
        self.channels["cannon_b"] = pygame.mixer.Channel(9)
        self.channels["flare"] = pygame.mixer.Channel(10)
        self.channels["explosion"] = pygame.mixer.Channel(11)
        self.channels["kill_explosion"] = pygame.mixer.Channel(12)
        self.channels["utility"] = pygame.mixer.Channel(13)
        self._cannon_channel_toggle = 0

        # Engine sound
        t_eng = np.linspace(0, 2.0, int(sample_rate * 2.0), False)
        eng_noise = self._periodic_noise(len(t_eng), 4, 90, 18, seed=11) * 0.5
        eng_hum = np.sin(2 * np.pi * 90 * t_eng) * 0.3
        self.engine_sound = self._make_sound((eng_noise + eng_hum) * 0.25)

    def _load_voice_warnings(self):
        """Loads bundled WAV alerts relative to this source file."""
        voice_dir = Path(__file__).resolve().parent / "assets" / "audio"
        voice_files = {
            "voice_missile": "missile_warning.ogg",
            "voice_pull_up": "pull_up_warning.ogg",
            "voice_radar_lock": "radar_lock_warning.ogg",
        }
        for key, filename in voice_files.items():
            path = voice_dir / filename
            if not path.exists():
                print(f"Voice warning missing: {path}")
                continue
            try:
                self.sounds[key] = pygame.mixer.Sound(str(path))
                self.sounds[key].set_volume(0.88)
            except pygame.error as exc:
                print(f"Unable to load voice warning {path}: {exc}")

    @staticmethod
    def _periodic_noise(sample_count, min_cycles, max_cycles, components, seed):
        """Creates deterministic band-limited noise that loops without a seam."""
        sample_count = max(8, int(sample_count))
        rng = np.random.default_rng(seed)
        phase_axis = (2.0 * np.pi / sample_count) * np.arange(sample_count)
        wave = np.zeros(sample_count, dtype=np.float64)
        cycles = rng.integers(min_cycles, max_cycles + 1, size=components)
        phases = rng.uniform(0.0, 2.0 * np.pi, size=components)
        amplitudes = rng.uniform(0.35, 1.0, size=components)
        for cycles_i, phase_i, amplitude_i in zip(cycles, phases, amplitudes):
            wave += amplitude_i * np.sin(cycles_i * phase_axis + phase_i)
        peak = float(np.max(np.abs(wave)))
        return wave / peak if peak > 1e-9 else wave

    def _make_sound(self, wave):
        wave = np.clip(wave, -1.0, 1.0)
        audio_16bit = (wave * 32767).astype(np.int16)
        stereo_audio = np.column_stack((audio_16bit, audio_16bit))
        return pygame.sndarray.make_sound(stereo_audio)

    def _play_voice(self, sound_key, cooldown_ms, priority, force=False):
        """Plays one cockpit voice alert without repeating every frame.

        Priority: missile > pull-up > radar lock. A higher-priority warning may
        interrupt a lower-priority sentence, while equal/lower warnings wait.
        """
        if not self.enabled or sound_key not in self.sounds:
            return

        now = pygame.time.get_ticks()
        last = self.voice_last_play_ms.get(sound_key, -cooldown_ms)
        if not force and now - last < cooldown_ms:
            return

        channel = self.channels.get("voice")
        if channel is None:
            return

        if not channel.get_busy():
            self.voice_priority = 0
        elif priority <= self.voice_priority:
            return
        else:
            channel.stop()

        channel.play(self.sounds[sound_key])
        channel.set_volume(0.95)
        self.voice_priority = priority
        self.voice_last_play_ms[sound_key] = now

    def _play_effect_throttled(self, channel_name, sound_key, interval_ms, force=False, volume=1.0):
        """Plays a warning effect on entry, then only after a long interval."""
        if not self.enabled or sound_key not in self.sounds:
            return
        channel = self.channels.get(channel_name)
        if channel is None:
            return
        now = pygame.time.get_ticks()
        last = self.effect_last_play_ms.get(sound_key, -interval_ms)
        if not force and now - last < interval_ms:
            return
        if channel.get_busy():
            channel.stop()
        channel.play(self.sounds[sound_key])
        channel.set_volume(volume)
        self.effect_last_play_ms[sound_key] = now

    def play(self, sound_name):
        if not self.enabled or sound_name not in self.sounds:
            return

        sound = self.sounds[sound_name]
        if sound_name == "missile_launch":
            channel = self.channels["sfx"]
            channel.play(sound)
            channel.set_volume(0.92)
        elif sound_name == "cannon":
            # Alternate two channels so the high-rate M61 burst is not cut off.
            key = "cannon_a" if self._cannon_channel_toggle == 0 else "cannon_b"
            self._cannon_channel_toggle = 1 - self._cannon_channel_toggle
            channel = self.channels[key]
            channel.play(sound)
            channel.set_volume(0.88)
        elif sound_name == "flare":
            channel = self.channels["flare"]
            channel.play(sound)
            channel.set_volume(0.92)
        elif sound_name == "kill_explosion":
            channel = self.channels["kill_explosion"]
            channel.play(sound)
            channel.set_volume(1.0)
        elif sound_name == "explosion":
            channel = self.channels["explosion"]
            channel.play(sound)
            channel.set_volume(0.90)
        elif sound_name == "reload":
            channel = self.channels["utility"]
            channel.play(sound)
            channel.set_volume(0.80)
        else:
            sound.play()

    def start_engine(self):
        """Starts the continuous flight wind/engine bed when combat begins."""
        if not self.enabled or not hasattr(self, "engine_sound"):
            return
        channel = self.channels.get("engine")
        if channel is None:
            return
        # Idempotent: entering PLAYING more than once must not restart or layer
        # multiple copies of the continuous background sound.
        if not channel.get_busy():
            channel.play(self.engine_sound, loops=-1)
        channel.set_volume(0.30)

    def stop_engine(self):
        """Stops the flight wind/engine bed outside an active mission."""
        if not self.enabled:
            return
        channel = self.channels.get("engine")
        if channel is not None and channel.get_busy():
            channel.stop()

    def update_engine_pitch(self, throttle_pct):
        if self.enabled and self.channels["engine"].get_busy():
            volume = 0.2 + 0.5 * (throttle_pct / 100.0)
            self.channels["engine"].set_volume(min(1.0, volume))

    def update_afterburner(self, active):
        """Starts/stops the continuous afterburner roar."""
        if not self.enabled:
            return
        channel = self.channels.get("afterburner")
        sound = self.sounds.get("afterburner")
        if channel is None or sound is None:
            return
        if active:
            if not channel.get_busy():
                channel.play(sound, loops=-1)
            channel.set_volume(0.62)
        elif channel.get_busy():
            channel.stop()

    def play_warning(self, force=False):
        """Incoming missile: immediate alert, then a reminder about every 7 seconds."""
        if not self.enabled:
            return
        self._play_effect_throttled(
            "warning", "warning", interval_ms=7000, force=force, volume=0.70
        )
        self._play_voice(
            "voice_missile", cooldown_ms=7500, priority=3, force=force
        )

    def stop_missile_warning(self):
        if self.enabled and self.channels["warning"].get_busy():
            self.channels["warning"].stop()

    def play_lock_sound(self, is_solid=False, force=False):
        """Rate-limited seeker cue; avoids tiny samples restarting every frame."""
        if not self.enabled:
            return
        sound_key = "lock_solid" if is_solid else "lock_seeking"
        self._play_effect_throttled(
            "lock",
            sound_key,
            interval_ms=650 if is_solid else 300,
            force=force,
            volume=0.48 if is_solid else 0.34,
        )

    def stop_lock_sound(self):
        if self.enabled and self.channels["lock"].get_busy():
            self.channels["lock"].stop()

    def play_altitude_warning(self, force=False):
        """Low-altitude alert on entry, then periodic reminders instead of looping."""
        if not self.enabled:
            return
        self._play_effect_throttled(
            "altitude", "altitude_warning", interval_ms=5000, force=force, volume=0.70
        )
        self._play_voice(
            "voice_pull_up", cooldown_ms=8500, priority=2, force=force
        )

    def stop_altitude_warning(self):
        if self.enabled and self.channels["altitude"].get_busy():
            self.channels["altitude"].stop()

    def play_enemy_lock_warning(self, force=False, locked=False):
        """Periodic radar cue instead of continuously restarting a short sample."""
        if not self.enabled:
            return
        self._play_effect_throttled(
            "enemy_lock",
            "enemy_lock",
            interval_ms=900 if locked else 1600,
            force=force,
            volume=0.58 if locked else 0.42,
        )
        self._play_voice(
            "voice_radar_lock",
            cooldown_ms=6500,
            priority=1,
            force=force,
        )

    def stop_enemy_lock_warning(self):
        if self.enabled and self.channels["enemy_lock"].get_busy():
            self.channels["enemy_lock"].stop()

    def stop_all_warnings(self):
        """Silences alert channels when the mission ends or the aircraft is destroyed."""
        if not self.enabled:
            return
        for name in ("warning", "lock", "altitude", "enemy_lock", "voice"):
            channel = self.channels.get(name)
            if channel is not None and channel.get_busy():
                channel.stop()
        self.voice_priority = 0

    def stop_all(self):
        """Stops every mixer channel when leaving the browser game loop."""
        if not self.enabled:
            return
        try:
            pygame.mixer.stop()
        except pygame.error:
            pass
