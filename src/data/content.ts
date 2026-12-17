export const profile = {
  name: 'Divyaraj Nakum',
  headline: 'Robotics & Mechatronics Engineer',
  tagline: 'Building intelligent robotic systems at the intersection of mechanical design, perception, autonomy, and automation.',
  location: 'Tempe, Arizona, USA',
  email: 'dnakum@asu.edu',
  linkedin: 'https://www.linkedin.com/in/divyaraj-nakum',
  github: 'https://github.com/divya-tempe',
  resume: '/Divyaraj_Nakum_Resume.pdf',
  // Replace this file with a real photo (e.g. /images/profile.jpg) and update the path here.
  photo: '/images/profile-placeholder.svg',
  availability: 'Available for Opportunities',
  roles: ['Robotics', 'Mechatronics', 'Automation / Controls', 'Mechanical', 'Manufacturing', 'Test / Validation'],
}

export type Project = {
  slug: string; title: string; context: string; category: string; featured: boolean
  summary: string; image?: string; imageAlt?: string; tech: string[]
  metrics: { value: string; label: string }[]
  links: { label: string; href: string }[]
  video?: string
  gallery?: { src: string; alt: string; caption: string }[]
  flow?: string[]
  sections: { heading: string; body: string[] }[]
}

export const projects: Project[] = [
  {
    slug: 'semantic-fetch-mobile-manipulator',
    title: 'Semantic Fetch Mobile Manipulator',
    context: 'RAS 598 · Mobile Robotics · Arizona State University',
    category: 'Robotics & Autonomy', featured: true,
    summary: 'A ROS 2 mobile manipulator that maps a warehouse, navigates autonomously with Nav2 and SLAM, and sequences a custom 3-DOF arm through a fetch mission — the navigation and manipulation foundation for natural-language object retrieval.',
    image: '/images/semantic-pregrasp.jpg',
    imageAlt: 'Simulated mobile manipulator with custom 3-DOF arm in a Gazebo warehouse aisle',
    tech: ['ROS 2 Jazzy', 'Nav2', 'SLAM Toolbox', 'AMCL', 'Gazebo Harmonic', 'Python', 'URDF / Xacro', 'LiDAR'],
    metrics: [
      { value: '0.03 m', label: 'final distance to navigation goal' },
      { value: '24 s', label: 'goal completion, zero recoveries' },
      { value: '26.15 × 25.85 m', label: 'SLAM-mapped warehouse' },
      { value: '0.81 m', label: 'custom arm maximum reach' },
    ],
    links: [{ label: 'Full project report', href: 'https://suyash-asu.github.io/semantic_fetch_robot/' }],
    flow: ['SLAM mapping', 'AMCL localization', 'Nav2 path planning', 'Fetch coordinator', 'Arm sequencing', 'Deliver'],
    gallery: [
      { src: '/images/semantic-lidarMap.jpg', alt: 'RViz view of the SLAM-built warehouse occupancy map', caption: 'SLAM Toolbox occupancy map of the simulated warehouse, built by teleoperation and saved for Nav2 localization.' },
      { src: '/images/semantic-mapPath.jpg', alt: 'Planned navigation path through the warehouse map', caption: 'Nav2 global plan through the mapped warehouse.' },
      { src: '/images/semantic-pregrasp.jpg', alt: 'Custom 3-DOF arm in pregrasp pose in Gazebo', caption: 'Custom 3-DOF arm moving to its calibrated pregrasp pose.' },
      { src: '/images/semantic-grasp.jpg', alt: 'Arm reaching to grasp position near the floor', caption: 'Grasp pose — all-pitch joint design reduces inverse kinematics to a planar reach problem.' },
      { src: '/images/semantic-carry.jpg', alt: 'Arm in carry pose holding position above the base', caption: 'Carry pose for transporting a retrieved object back to the operator.' },
      { src: '/images/semantic-cleanNoisy.jpg', alt: 'Clean versus noise-injected LiDAR scan comparison', caption: 'Noise injector: Gaussian corruption of LiDAR (±20 mm) and odometry to test robustness under realistic sensor degradation.' },
    ],
    sections: [
      { heading: 'Problem', body: ['Most service robots either move well or manipulate well — few do both while understanding flexible natural-language requests like "fetch the red bottle." The goal: a mobile manipulator that interprets a request, navigates a mapped indoor warehouse, locates the object, grasps it with a mounted arm, and returns it to the operator.'] },
      { heading: 'Engineering Challenge', body: ['There is no official URDF combining a TurtleBot-class base with a manipulator arm, and the standard ros2_control arm stack failed outright on the development platform (an ABI mismatch in the apt-packaged gz_ros2_control). AMCL also would not publish the map→odom transform reliably at startup, which blocked Nav2 costmap activation entirely. The system had to be re-architected around what actually worked in simulation.'] },
      { heading: 'My Approach', body: ['I designed the system as a Perception → Estimation → Planning → Actuation pipeline with decoupled navigation and manipulation planners coordinated by a task-level fetch sequencer. Platform choices were driven by evidence: bcr_bot over TurtleBot4 (a working base-plus-arm description), a custom 3-DOF all-pitch arm over OpenMANIPULATOR-X (planar inverse kinematics, 0.81 m reach), and Gazebo-native joint position controllers over the broken ros2_control path.'] },
      { heading: 'Implementation', body: ['I built the SLAM mapping workflow (SLAM Toolbox in online async mode, custom frame/topic configuration), tuned Nav2 and AMCL parameters for the robot TF tree, and implemented the static-transform workaround that lets Nav2 activate before AMCL converges. Custom ROS 2 nodes handle goal navigation (NavigateToPose action client), arm pose sequencing (home → pregrasp → grasp → carry, with command resending to overcome physics-step latency), the fetch-coordinator state machine (IDLE → NAV_TO_OBJECT → GRASP → NAV_HOME → DELIVER), and a noise injector that corrupts LiDAR and odometry at realistic magnitudes for robustness testing. Differential-drive and arm forward kinematics were derived and verified against simulation joint states.'] },
      { heading: 'Results', body: ['Autonomous navigation is delivered and verified: the robot accepts Nav2 goals, plans through the 26.15 × 25.85 m mapped warehouse, and reached its target within 0.03 m in 24 seconds with zero recovery behaviors. The arm executes its full pose sequence reliably, the fetch coordinator runs the complete mission state machine, and the noise injector publishes corrupted scans at full sensor rate (30 Hz LiDAR). The semantic vision layer — open-vocabulary detection with YOLOWorld on an RGB-D stream feeding a queryable semantic map — is designed and is the next integration step, along with object spawning for the full pick-and-place pipeline.'] },
      { heading: 'Lessons Learned', body: ['Integration is where robotics projects live or die: TF frame mismatches, transform timing, and broken upstream packages consumed more effort than the algorithms. Decoupling navigation from manipulation, validating each subsystem in isolation before composing them, and designing workarounds that degrade gracefully (rather than blocking startup) turned a fragile stack into a dependable one.'] },
    ],
  },
  {
    slug: 'geometry-guided-sparse-view-3dgs',
    title: 'Geometry-Guided Sparse-View 3D Gaussian Splatting',
    context: 'Machine Vision · Arizona State University',
    category: 'Computer Vision', featured: true,
    summary: 'Reconstructing 3D scenes from just 6 photos by aligning monocular depth priors to COLMAP geometry — more than doubling structural similarity over vanilla 3D Gaussian Splatting, with an honest map of where the method helps and where it hurts.',
    image: '/images/geometry-truck.jpg',
    imageAlt: 'Qualitative comparison at 6 input views: ground truth, dense baseline, depth-lifted reconstruction, and vanilla 3DGS',
    tech: ['Python', 'MiDaS DPT-Large', 'COLMAP / SfM', '3D Gaussian Splatting', 'CUDA / A100', 'LangSplat', 'Tanks and Temples'],
    metrics: [
      { value: '+2.03 dB', label: 'PSNR at 6 views (9.54 → 11.57)' },
      { value: '0.147 → 0.313', label: 'SSIM at 6 views' },
      { value: '0.678 → 0.543', label: 'LPIPS at 6 views' },
      { value: '~3 min', label: 'added preprocessing overhead' },
    ],
    links: [],
    flow: ['Sparse RGB views', 'MiDaS depth', 'COLMAP scale alignment', 'Back-projection', 'Dense point cloud', '3DGS training'],
    gallery: [
      { src: '/images/geometry-comparison.jpg', alt: 'Qualitative comparison at 6 input views: ground truth, dense baseline, depth-lifted, vanilla 3DGS', caption: 'Qualitative comparison at 6 input views — depth-lifted initialization recovers coherent truck geometry (PSNR 11.57, SSIM 0.313) where vanilla 3DGS collapses (PSNR 9.54, SSIM 0.147).' },
      { src: '/images/geometry-pipeline.jpg', alt: 'Pipeline: input image, MiDaS depth map, scale alignment scatter plots, 3DGS output', caption: 'Depth-lifted initialization pipeline: sparse input → MiDaS relative depth → per-image least-squares scale alignment against COLMAP anchors → back-projected point cloud → standard 3DGS.' },
      { src: '/images/geometry-sparse.jpg', alt: 'Reconstruction quality degrading from dense views to 6 and 3 sparse views', caption: 'The sparse-view problem: vanilla 3DGS collapses into needle-like artifacts when SfM geometry is too weak to initialize Gaussians.' },
    ],
    sections: [
      { heading: 'Problem', body: ['3D Gaussian Splatting produces photorealistic novel views, but normally needs dense capture — over 100 images. Robotics, AR, and rapid scene capture rarely have that luxury. With only 3–12 photos, the Structure-from-Motion initialization provides too few reliable 3D points, Gaussians distort into chaotic needle-like artifacts, and the reconstruction is unusable.'] },
      { heading: 'Engineering Challenge', body: ['Monocular depth estimators like MiDaS produce dense, geometrically consistent depth from a single image — but that depth is relative, not metric, while 3DGS operates in COLMAP\'s metric coordinate frame. Bridging the two frames per-image, and determining when a depth prior helps versus hurts, were the core research questions.'] },
      { heading: 'My Approach', body: ['Replace only the initialization — no changes to 3DGS training. For each sparse image, I aligned MiDaS DPT-Large depth to metric scale using COLMAP 2D–3D correspondences as anchors (~3,000–6,000 per image), solving a per-image least-squares scale-and-shift fit. Observed scale factors ranged from 7.97× to 40.02× across images, confirming a single global scale would fail. Aligned depths were back-projected through camera intrinsics and extrinsics into a dense colored point cloud that initializes otherwise standard 3DGS.'] },
      { heading: 'Implementation', body: ['The pipeline runs MiDaS inference, anchor-based alignment with depth clipping, stride-4 back-projection, and PLY export, then hands off to unmodified 30,000-iteration 3DGS training on an NVIDIA A100. Evaluation covered 3, 6, and 12 input views on the Tanks and Temples Truck scene, generalization to the Train scene, a no-alignment ablation, and a LangSplat study of whether better geometry improves open-vocabulary semantic grounding. Total added overhead: about 3 minutes on a 30-minute training pipeline.'] },
      { heading: 'Results', body: ['At 6 views, where COLMAP geometry is nearly degenerate, depth-lifted initialization improved PSNR by +2.03 dB (9.54 → 11.57), more than doubled SSIM (0.147 → 0.313), and cut LPIPS from 0.678 to 0.543 — coherent truck geometry where vanilla 3DGS produced artifacts. The improvement generalized to the Train scene (+1.17 dB). Removing metric alignment collapsed performance to 8.16 dB, below baseline, proving alignment is the critical step. Just as important: at 12 views the method degrades results (15.56 → 12.65 dB) because conventional geometry is already reliable and the dense initialization destabilizes optimization; at 3 views the effect is neutral. The LangSplat semantic study was a clean null result.'] },
      { heading: 'Lessons Learned', body: ['A method is only as good as its characterized operating regime. Reporting where depth priors help (severely sparse views), where they are neutral, and where they actively hurt is more valuable engineering than a single best-case number — and it is exactly what a practitioner needs to decide whether to use the technique.'] },
    ],
  },
  {
    slug: 'quadruped-robot-learning',
    title: 'Quadruped Robot Learning with VLM-Guided Navigation',
    context: 'CSE 598 · Advances in Robot Learning · Arizona State University',
    category: 'Robot Learning', featured: true,
    summary: 'Teaching a quadruped robot to walk with CMA-ES evolutionary optimization in simulation, transferring the gait to physical hardware, and steering it toward prompted targets with a vision-language model.',
    tech: ['Python', 'ROS 2', 'Gazebo', 'CMA-ES', 'Inverse Kinematics', 'SunFounder PiDog', 'Vision-Language Models'],
    metrics: [
      { value: '3', label: 'policy representations evaluated' },
      { value: '50 Hz', label: 'locomotion policy rate' },
      { value: 'Sim → Real', label: 'gait transferred to physical PiDog' },
      { value: '2 s', label: 'VLM steering query interval' },
    ],
    links: [{ label: 'Demo video', href: 'https://youtube.com/shorts/1NATHnDD7Qs' }],
    video: 'https://www.youtube.com/embed/1NATHnDD7Qs',
    flow: ['CMA-ES optimization', 'Gazebo simulation', 'Task-space gait + IK', 'Sim-to-real transfer', 'VLM steering'],
    sections: [
      { heading: 'Problem', body: ['Legged locomotion is a high-dimensional control problem: coordinating twelve joints into a stable, forward-moving gait is hard to hand-tune and expensive to learn with gradient-based reinforcement learning on limited compute. The goal was a learned walking gait for a SunFounder PiDog quadruped, transferred from simulation to the physical robot, with a vision-language model steering it toward objects named in a prompt.'] },
      { heading: 'Engineering Challenge', body: ['The first approach — a joint-space sinusoidal central pattern generator with learned amplitudes, frequencies, and phases — failed in instructive ways: the robot locked, crawled, and pivoted instead of walking. The search space was too unstructured for CMA-ES to find coordinated locomotion, and PPO-style reinforcement learning was impractical at the available compute budget. The representation, not the optimizer, was the bottleneck.'] },
      { heading: 'My Approach', body: ['I restructured the problem into task space: feet follow D-shaped trajectories (lift, swing, plant, push) parameterized by a small number of learned values, inverse kinematics converts foot targets to joint angles, and a hardcoded trot pattern coordinates the legs. CMA-ES then optimizes a compact, physically meaningful parameter set instead of raw joint trajectories. A third iteration learned per-leg phase parameters to generalize the gait.'] },
      { heading: 'Implementation', body: ['Policies were optimized with CMA-ES in Gazebo under ROS 2, evaluated across the three representations, and the learned gait was transferred to the physical PiDog. A vision-language steering layer runs alongside the 50 Hz locomotion policy: every 2 seconds it interprets the scene against the user prompt and applies a stride-length differential correction (bounded to [−1, +1]) to turn the robot toward the target object.'] },
      { heading: 'Results', body: ['The task-space representation produced a clear, stable trot where joint-space learning failed, the gait transferred from simulation to the physical robot, and VLM-guided steering adjusted walking direction toward prompted targets — all three project objectives met. The comparison across representations is itself a result: structure injected through kinematics and trajectory design beat brute-force search in a larger space.'] },
      { heading: 'Lessons Learned', body: ['In robot learning, parameterization is engineering. Giving the optimizer a representation that already encodes how legs should move — and reserving learning for the parameters that genuinely need tuning — made a hard problem tractable on modest compute and far easier to transfer to hardware.'] },
    ],
  },
  {
    slug: 'llm-vlm-controlled-robot',
    title: 'LLM/VLM-Controlled Robot with Agentic AI',
    context: 'RAS 545 · Arizona State University',
    category: 'Robotics & Autonomy', featured: true,
    summary: 'A tabletop Dobot arm controlled by natural language: a Gemini tool-calling agent sequences perception, calibrated pixel-to-robot conversion, and physical pick-and-place — including stacking, relative placement, and asking clarifying questions when commands are ambiguous.',
    image: '/images/llm-dobot-workspace.jpg',
    imageAlt: 'Physical Dobot workspace with colored blocks on a calibrated mat',
    tech: ['Python', 'Gemini 2.5 Flash', 'OpenCV', 'HSV Perception', 'Dobot', 'Agentic Tool Calling'],
    metrics: [
      { value: 'Natural language', label: 'command interface' },
      { value: 'Physical hardware', label: 'Dobot pick-and-place' },
      { value: 'Stacking + relative', label: 'placement modes' },
      { value: 'Clarification', label: 'dialogue for ambiguous commands' },
    ],
    links: [{ label: 'Demo video', href: 'https://youtu.be/-pQW6ShpX8w' }],
    video: 'https://www.youtube.com/embed/-pQW6ShpX8w',
    flow: ['Natural-language prompt', 'LLM tool calling', 'Camera + HSV perception', 'Scene JSON', 'Pixel→robot calibration', 'Pick-and-place primitives'],
    sections: [
      { heading: 'Problem', body: ['Programming a robot for every new task does not scale. This project asks whether a large language model, given the right tools and abstraction boundaries, can turn instructions like "pick up the small blue block and place it in the box on the right" into reliable physical action on a Dobot arm.'] },
      { heading: 'Engineering Challenge', body: ['Language models reason well but cannot be trusted with raw motor control or geometry. The design challenge was drawing the boundary: the model handles intent, sequencing, and ambiguity; deterministic code handles perception, calibration, and motion execution. Perception itself had to be robust enough — HSV segmentation under real lighting, centroid extraction, and an affine pixel-to-robot transform — for grasping to succeed.'] },
      { heading: 'My Approach', body: ['I exposed robot capabilities as tools in an agentic function-calling framework: home the robot, capture a scene, run detection, read a structured symbolic scene representation (JSON), convert pixel coordinates to robot coordinates, execute parameterized pick-and-place, and update scene memory. The model plans with these tools; conventional code guarantees each step is geometrically and physically sound.'] },
      { heading: 'Implementation', body: ['OpenCV HSV segmentation detects colored blocks and extracts centroids; an affine calibration maps image coordinates into the Dobot workspace; motion primitives (approach, descend, suction grasp, lift, move, place, release, retreat) compose into stacking and relative-placement behaviors. When a command is ambiguous — two blue blocks, an unspecified target — the system asks a clarifying question instead of guessing, and scene memory tracks state across multi-step tasks.'] },
      { heading: 'Results', body: ['The system executes multi-step natural-language manipulation on physical hardware across prompt families: color/size selection, directional placement, relative placement ("next to the red block"), stacking, and robot-only movement, including paraphrased commands. Known limitations are documented honestly: HSV perception is lighting-sensitive and a single 2D camera bounds spatial reasoning.'] },
      { heading: 'Lessons Learned', body: ['Embodied AI works when abstraction boundaries are respected. Letting the model do what it is good at — language, sequencing, dialogue — while keeping perception and control deterministic produced a system that is both flexible and dependable, and far easier to debug than an end-to-end approach.'] },
    ],
  },
  {
    slug: 'maze-solving-dobot',
    title: 'Autonomous Maze Solving with Dobot',
    context: 'RAS 545 · Arizona State University',
    category: 'Computer Vision', featured: false,
    summary: 'From a single camera image, the system detects a printed 4×4 maze, finds entrance and exit markers, plans a centerline path with BFS, and traces it with a Dobot arm — solving 3 of 3 test mazes.',
    image: '/images/maze-board.jpg',
    imageAlt: 'Generated 4x4 maze beside the printed maze board in the camera workspace with start and goal markers',
    tech: ['Python', 'OpenCV', 'Otsu Thresholding', 'BFS Path Planning', 'Distance Transform', 'Dobot'],
    metrics: [
      { value: '3 / 3', label: 'mazes solved' },
      { value: '16–20', label: 'path steps per maze' },
      { value: 'Single image', label: 'perception input' },
    ],
    links: [{ label: 'Demo video', href: 'https://youtu.be/I8yGeEGMo40' }],
    video: 'https://www.youtube.com/embed/I8yGeEGMo40',
    flow: ['Camera capture', 'Maze + marker detection', 'Walkable grid', 'BFS shortest path', 'Centerline smoothing', 'Dobot execution'],
    sections: [
      { heading: 'Problem', body: ['Given any generated 4×4 maze printed on a board in the camera view, autonomously detect the maze, determine entrance and exit, compute a solution, and physically trace it with the robot end-effector at safe clearance.'] },
      { heading: 'Approach & Implementation', body: ['Otsu thresholding and morphology isolate the maze walls; HSV detection finds the red/green start and goal markers. The walkable space is safety-dilated into a grid, BFS finds the shortest path, and a distance-transform centerline step keeps the trajectory centered in corridors before smoothing. Pixel waypoints are calibrated into robot coordinates for Dobot execution.'] },
      { heading: 'Results', body: ['All three test mazes were solved end-to-end, with path lengths of 18, 16, and 20 steps compressed to 10, 20, and 13 executed waypoints respectively.'] },
    ],
  },
  {
    slug: 'tic-tac-toe-robot',
    title: 'Vision-Guided Tic-Tac-Toe Robot',
    context: 'RAS 545 · Arizona State University',
    category: 'Robotics & Autonomy', featured: false,
    summary: 'A human plays tic-tac-toe against a Dobot: the camera reads the board, Minimax chooses optimal responses, and strict input validation catches wrong-color or double placements before they corrupt the game.',
    tech: ['Python', 'OpenCV', 'HSV Detection', 'Minimax Search', 'Dobot', 'Unit Testing'],
    metrics: [
      { value: 'Minimax', label: 'optimal game search' },
      { value: 'Dwell-commit', label: 'move detection' },
      { value: 'Mock-robot', label: 'dry-run testing' },
    ],
    links: [],
    flow: ['Board observation', 'Move detection', 'Validation', 'Minimax decision', 'Dobot placement'],
    sections: [
      { heading: 'Problem', body: ['Build a complete human-robot game loop: observe a 3×3 grid through a camera, detect human moves made with colored cubes, respond optimally, and declare win/loss/draw — robustly, under real-world perception noise.'] },
      { heading: 'Approach & Implementation', body: ['HSV detection maps red/blue cubes to cells with a dwell-based commit so transient occlusions do not register as moves; colors are auto-assigned from the first move. Minimax search selects optimal responses, and a validation layer rejects wrong-color pieces and double placements with feedback instead of silently accepting a corrupted board. The modular Python codebase includes a mock-robot dry-run mode and unit tests, so game logic is verified without hardware.'] },
      { heading: 'Results', body: ['A complete, playable human-versus-robot system with perception, game logic, error handling, and physical placement integrated — a compact study in designing robot interaction that fails gracefully.'] },
    ],
  },
]

export const experience = [
  {
    role: 'Proposal Engineer', org: 'L&T Heavy Engineering', place: 'Surat, India', dates: 'Jun 2023 – Dec 2024',
    points: [
      'Developed technical and commercial proposals for custom, multi-million-dollar heat-transfer equipment for domestic and international clients.',
      'Coordinated mechanical, thermal, electrical, and manufacturing inputs; evaluated materials, fabrication processes, cost, and risk against client specifications (ASME/TEMA).',
      'Supported client and vendor technical clarifications, specification negotiation, and cross-functional proposal reviews.',
    ],
  },
  {
    role: 'Research Assistant', org: 'SysIDEA Robotics Lab, IIT Gandhinagar', place: 'Gandhinagar, India', dates: 'Jan 2023 – Jul 2023',
    points: [
      'Designed linear, circular, and spline trajectory planners for robotic grippers, achieving approximately 90% handling efficiency in physical validation trials.',
      'Built precision test benches for force sensors and actuators; validated gripper performance through structured testing and design reviews.',
    ],
  },
  {
    role: 'Graduate Teaching Assistant', org: 'Arizona State University', place: 'Tempe, Arizona', dates: '2026',
    points: ['Supported graduate engineering instruction at Arizona State University while completing the M.S. in Robotics and Autonomous Systems.'],
  },
]

export const skills: { category: string; items: string[] }[] = [
  { category: 'Robotics & Autonomous Systems', items: ['ROS 2', 'Nav2', 'SLAM Toolbox', 'AMCL', 'MoveIt 2', 'Mobile Robotics', 'Manipulation', 'Kinematics & Inverse Kinematics', 'Trajectory / Motion Planning', 'Sensor Fusion', 'Multi-Robot Systems'] },
  { category: 'Mechanical Design / CAD', items: ['SolidWorks (4+ years)', 'CAD/CAM', 'Mechanical Design', 'GD&T', 'Tolerance Analysis', 'DFM / DFA', 'Mechanism Design'] },
  { category: 'Manufacturing & Quality', items: ['Fabrication Processes', 'Materials Selection', 'Cost Estimation', 'ASME / TEMA Codes', 'Root-Cause Analysis', 'FMEA', 'Process Improvement', 'Vendor / Client Coordination'] },
  { category: 'Programming', items: ['Python', 'C / C++', 'Arduino / Embedded Systems', 'Git', 'Docker', 'SQL', 'Linux / Ubuntu'] },
  { category: 'Computer Vision / Perception', items: ['OpenCV', 'COLMAP / Structure-from-Motion', 'MiDaS Monocular Depth', '3D Gaussian Splatting', 'Camera Calibration', 'RGB-D Perception', 'YOLOWorld / CLIP', 'Vision-Language Models'] },
  { category: 'Simulation & Engineering Analysis', items: ['Gazebo Harmonic', 'MATLAB', 'Simulink', 'Finite Element Analysis', 'Experimental Design & Ablation Studies'] },
  { category: 'Controls & Automation', items: ['Robot Control', 'Gait / Trajectory Control', 'Actuator & Force-Sensor Systems', 'LLM Tool-Calling Automation', 'State-Machine Task Sequencing'] },
  { category: 'Testing / Validation', items: ['Test-Bench Design', 'System Verification & Test Planning', 'Sim-to-Real Validation', 'Hardware-in-the-Loop Testing', 'Sensor-Noise Robustness Testing', 'Defect Tracking'] },
  { category: 'Engineering Tools', items: ['PyTorch', 'NumPy', 'scikit-learn', 'CMA-ES / Evolutionary Optimization', 'Reinforcement Learning', 'Hugging Face', 'Jira', 'Microsoft Excel'] },
]

export const education = [
  { degree: 'M.S., Robotics and Autonomous Systems', school: 'Arizona State University, Tempe', dates: 'Jan 2025 – Dec 2026', detail: 'GPA 3.87 / 4.00' },
  { degree: 'B.Tech., Mechanical Engineering', school: 'LD College of Engineering, Ahmedabad, India', dates: '2019 – 2023', detail: 'GPA 3.85 / 4.00' },
]
