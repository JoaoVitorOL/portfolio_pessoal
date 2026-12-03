import React, { useState } from 'react';
import { Image, Linking, Pressable, Text, View } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { ProjectItem } from '../../i18n/translations';
import { commonStyles } from '../common/commonStyles';
import { styles } from './ProjectCard.styles';

const thumbnails: Record<ProjectItem['thumbKey'], number> = {
  gdd: require('../../../assets/videosthumbs/GDDGameThumb.png'),
  springboot: require('../../../assets/videosthumbs/SpringBootThumb.png'),
  cracker: require('../../../assets/videosthumbs/PasswordCrackerThumb.png'),
  encrypto: require('../../../assets/videosthumbs/EncryptoThumb.png'),
  downloader: require('../../../assets/videosthumbs/VideoDownloaderThumb.png'),
  calculator: require('../../../assets/videosthumbs/CalculadoreThumb.png'),
  pygame: require('../../../assets/videosthumbs/PygameThumb.png'),
};

const videos: Record<string, number> = {
  'PitchGDDGame.mp4': require('../../../assets/videos/PitchGDDGame.mp4'),
  'SpringBoot petshop.mp4': require('../../../assets/videos/SpringBoot petshop.mp4'),
  'PasswordCracker.mp4': require('../../../assets/videos/PasswordCracker.mp4'),
  'Encrypto.mp4': require('../../../assets/videos/Encrypto.mp4'),
  'VideoDownloader.mp4': require('../../../assets/videos/VideoDownloader.mp4'),
  'Calculadora.mp4': require('../../../assets/videos/Calculadora.mp4'),
  'PygameRoleta.mp4': require('../../../assets/videos/PygameRoleta.mp4'),
};

interface ProjectCardProps {
  project: ProjectItem;
  compact: boolean;
}

export function ProjectCard({ project, compact }: ProjectCardProps) {
  const [videoStarted, setVideoStarted] = useState(false);

  return (
    <View style={[commonStyles.sectionCard, styles.card, compact && styles.cardCompact]}>
      <Text style={styles.title}>{project.title}</Text>
      <View style={styles.videoFrame}>
        {videoStarted ? (
          <ProjectVideo project={project} />
        ) : (
          <Pressable
            onPress={() => setVideoStarted(true)}
            style={styles.videoCover}
            accessibilityRole="button"
            accessibilityLabel={`Play ${project.title}`}
          >
            <Image source={thumbnails[project.thumbKey]} style={styles.video} resizeMode="cover" />
            <View style={styles.playButton}>
              <Text style={styles.playIcon}>▶</Text>
            </View>
          </Pressable>
        )}
      </View>

      <Pressable onPress={() => Linking.openURL(project.linkUrl)} style={styles.projectLink}>
        <Text style={styles.projectLinkText}>{project.linkLabel}  ↗</Text>
      </Pressable>

      <Text style={commonStyles.label}>{project.toolsLabel}</Text>
      <Text style={styles.tools}>{project.tools}</Text>
      <Text style={commonStyles.label}>{project.descriptionLabel}</Text>
      <Text style={styles.description}>{project.description}</Text>
    </View>
  );
}

function ProjectVideo({ project }: { project: ProjectItem }) {
  const player = useVideoPlayer(videos[project.videoFile], videoPlayer => {
    videoPlayer.loop = false;
    videoPlayer.play();
  });

  return <VideoView player={player} style={styles.video} nativeControls contentFit="cover" />;
}
