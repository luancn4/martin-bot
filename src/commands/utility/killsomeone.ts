import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import type { Command, GuildInteraction } from "../../types/types.js";

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName("killsomeone")
    .setDescription("Someone will randomly disconnect from the voice channel"),

  execute: async (interaction: GuildInteraction) => {
    if (!interaction.inCachedGuild()) return;

    const voiceChannel = interaction.member.voice.channel;

    if (voiceChannel) {
      const randomMember = voiceChannel.members.random();
      const memberRole = randomMember?.roles.highest.name;
      const shouldAvoidDc = memberRole === "Heartless";

      if (shouldAvoidDc) {
        await command.execute(interaction);
      }

      await randomMember?.voice.disconnect();
      return;
    } else {
      console.log("O usuário não está em um canal de voz.");
    }
  },
};
