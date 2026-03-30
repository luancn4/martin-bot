import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  GuildMember,
  type GuildTextBasedChannel,
} from "discord.js";

export interface GuildInteraction extends ChatInputCommandInteraction {
  guildId: string;
  guild: ChatInputCommandInteraction["guild"];
  member: GuildMember;
  channel: GuildTextBasedChannel;
}

export interface Command {
  data: SlashCommandBuilder;
  execute: (interaction: GuildInteraction) => Promise<void>;
}
