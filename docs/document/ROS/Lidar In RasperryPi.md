# 雷达树莓派配置教程


## 一、前置准备
> 系统：Ubuntu Server 22.04
> 设备：树莓派4b
> ROS2：Humble

### 1. 远程转发服务准备
> 此项可做可不做，如果需要使用到图形化界面观察点云或者不确定，可以做

调试时直接在Windows利用ssh连接树莓派，多终端调试

#### （1）Windows安装X服务器
> 原因：Windows和Linux支持图形化用的是不同的协议和方式，需要一个媒介为windows翻译从而实现通信

1. 链接：https://sourceforge.net/projects/vcxsrv/
2. 配置向导XLaunch
	
3. 配置Windows的系统变量
	Windows终端（ssh终端）
	```bash
	set DISPLAY=localhost:0.0
	```

#### （2）Linux服务器配置
```bash
# 编辑SSH配置文件
sudo nano /etc/ssh/sshd_config

# 确保以下两行未被注释
X11Forwarding yes
X11UseLocalhost no

# 重启SSH服务
sudo systemctl restart sshd

# 安装xauth（关键！）
sudo apt install xauth  # Debian/Ubuntu
sudo yum install xauth  # CentOS/RHEL
```

#### （3）ssh连接与图形转发（可以不用配置，看自己需要）
1. 连接
	```bash
	ssh -X username@server_ip （安全模式）

	或 

	ssh -Y username@server_ip （无限制模式）
	```
> 参数我一般直接用 -Y，操作更方便，而且我连的是我自己可信任的服务器

```bash
ip a
# 查看服务器ip（如果需要的话，软件推荐Advanced Ip Scanner)

软件链接：https://www.advanced-ip-scanner.com/cn/
```

2. 验证
```bash
echo $DISPLAY	#成功则显示：localhost:10.0 也可能不是localhost是用户名

xclock	# 测试程序，连接成功则会显示一个时钟在windows
```


## 二、ROS2和mid-360配置
### 1. ROS2
fishros一键安装
```bash
wget http://fishros.com/install -O fishros && . fishros
```

### 2. mid-360配置
#### （1）基础依赖配置
```bash
pip install catkin_pkg
pip install empy==3.3.4
pip install numpy
pip install lark
sudo apt-get install ros-humble-pcl-ros
sudo apt install ros-humble-tf-transformations
sudo pip3 install transforms3d
```

#### （2）主机网路配置
1. 确认网卡：`ip link`
	一般都是eth0
	![](./pictures/Lidar%20In%20树莓派/file-20260411221545110.png)
2. 编辑配置文件：`sudo nano /etc/netplan/00-installer-config.yaml`
	复制下面的内容，一定要按照这个缩进，yaml文件对缩进及其敏感
```
network:
  version: 2
  renderer: networkd
  ethernets:
    eth0:
      dhcp4: false
      addresses:
        - 192.168.1.50/24
```
	ctrl+o回车保存，ctrl+x退出
![](./pictures/Lidar%20In%20树莓派/file-20260411221926129.png)
3. 测试和应用配置
```bash
sudo netplan try      # 测试：有错会直接提示
sudo netplan apply    # 没有问题就应用配置
```
4. 验证（要接雷达才能是生效的）
```bash
ip addr show eth0  # 网卡名
```


#### 目录结构
> ~/
├── ros/ (驱动层)
│   ├── Livox-SDK2/
│   ├── ws_livox/
│       ├── src/
│   │       └── livox_ros_driver2/
└── ws_test/ (应用层)
    ├── src/
    │   ├── fast_lio/ -> start.launch.py
    │   ├── odometry/ -> odometry_listener_launch.py | all_in_one.launch.py(启动文件)
    │   ├── sensor_data_msgs/  -> sensor_publisher_node
    │   └── sensor_data_msgs_subscriber/  -> sensor_data_msgs_subscriber_node
#### （3）Livox-SDK2
地址：[[https://github.com/Livox-SDK/Livox-SDK2.git]]
```bash
git clone https://github.com/Livox-SDK/Livox-SDK2.git
cd ./Livox-SDK2/
mkdir build
cd build
cmake .. && make
sudo make install
```


#### （4）驱动配置(livox_ros_driver2)

> 安装和编译

地址：[[https://github.com/Livox-SDK/livox_ros_driver2.git]]

*程序包我会一起打包，如果没有wsl或者Ubuntu，就不要在Windows下clone，两边文件系统不一致，在Windows下clone的放到树莓派里无法编译*


```bash
#终端进入到/src/livox_ros_driver2目录下
source /opt/ros/humble/setup.sh
./build.sh humble


#如果build不行的话建议用ROS2最常用的编译方法,
#终端进入到/ws_livox目录下
colcon build  #如果里面有别的功能包，学过ROS2的应该知道在后面加--packages-select来指定编译
source install/setup.bash

# 这两个编译指令不能混用，否则会出错
```

> 修改config文件夹中的MID_360onfig.json

```
{
  "lidar_summary_info" : {
    "lidar_type": 8
  },
  "MID360": {
    "lidar_net_info" : {
      "cmd_data_port": 56100,
      "push_msg_port": 56200,
      "point_data_port": 56300,
      "imu_data_port": 56400,
      "log_data_port": 56500
    },
    "host_net_info" : {
      "cmd_data_ip" : "192.168.1.50",    # 这四个我标记的地方改成和设置那边IPv4一样的ip就行
      "cmd_data_port": 56101,
      "push_msg_ip": "192.168.1.50",     # 你完全可以复制我这个，完全可用
      "push_msg_port": 56201,
      "point_data_ip": "192.168.1.50",   # 对的就是这四个
      "point_data_port": 56301,
      "imu_data_ip" : "192.168.1.50",    # 四个截至到这里
      "imu_data_port": 56401,
      "log_data_ip" : "",
      "log_data_port": 56501
    }
  },
  "lidar_configs" : [
    {
      "ip" : "192.168.1.146",            # 这个不一样了,ip最后改成1+雷达序列码后两位(雷达本体旁边贴纸）
      "pcl_data_type" : 1,
      "pattern_mode" : 0,
      "extrinsic_parameter" : {
        "roll": 0.0,
        "pitch": 0.0,
        "yaw": 0.0,
        "x": 0,
        "y": 0,
        "z": 0
      }
    }
  ]
}

#！！！！！！！！！！记住除了我标注的地方其他地方不用动！！！！！！！！！！
```

#### （5）fast_lio配置

地址：https://github.com/Ericsii/FAST_LIO_ROS2.git

> 这个git clone下来后名字是FAST_LIO_ROS2之类的，建议把包的名字和程序全局改为fast_lio，不然可能会编译出问题
> 和livox_ros_driver2一样，程序包我会打包一起发送

#### （6）合并
> 合并msg_MID360_launch.py 和 mapping_mid360.launch.py 两个launch文件，这样就不用开两个终端

现在fast_lio的launch文件夹里新建一个启动文件，名字随意（eg. start.launch.py 或 mapping_livox.launch.py），然后输入以下带代码

```python
import os.path
import os

from ament_index_python.packages import get_package_share_directory

import launch
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.substitutions import LaunchConfiguration, PathJoinSubstitution
from launch.conditions import IfCondition

from launch_ros.actions import Node



xfer_format   = 1    # 0-使用 PointCloud2 格式（PointXYZRTL）, 1-自定义点云格式
multi_topic   = 0    # 0-所有 LiDARs 共享同一话题, 1-每个 LiDAR 使用独立话题
data_src      = 0    # 0-数据来源于 lidar, 其他数字属于无效数据源
publish_freq  = 10.0 # 发布频率, 5.0, 10.0, 20.0, 50.0, etc.
output_type   = 0
frame_id      = 'livox_frame'  # 坐标框架ID

# 指定 LiDAR 数据文件的路径（需要绝对路径）
lvx_file_path = '/home/hurricane/ws_livox/src/Indoor_sampledata.lvx2'

cmdline_bd_code = 'livox0000000001'

 # 完整的用户配置文件路径（需要绝对路径）
user_config_path = '/home/hurricane/ws_livox/src/livox_ros_driver2/config/MID360_config.json'


livox_ros2_params = [
    {"xfer_format": xfer_format},
    {"multi_topic": multi_topic},
    {"data_src": data_src},
    {"publish_freq": publish_freq},
    {"output_data_type": output_type},
    {"frame_id": frame_id},
    {"lvx_file_path": lvx_file_path},
    {"user_config_path": user_config_path},
    {"cmdline_input_bd_code": cmdline_bd_code}
]

def generate_launch_description():

    livox_driver = Node(
        package='livox_ros_driver2',
        executable='livox_ros_driver2_node',
        name='livox_lidar_publisher',
        output='screen',
        parameters=livox_ros2_params
        )

    package_path = get_package_share_directory('fast_lio')
    default_config_path = os.path.join(package_path, 'config')
    default_rviz_config_path = os.path.join(
        package_path, 'rviz', 'fastlio.rviz')

    use_sim_time = LaunchConfiguration('use_sim_time')
    config_path = LaunchConfiguration('config_path')
    config_file = LaunchConfiguration('config_file')
    rviz_use = LaunchConfiguration('rviz')
    rviz_cfg = LaunchConfiguration('rviz_cfg')

    declare_use_sim_time_cmd = DeclareLaunchArgument(
        'use_sim_time', default_value='false',
        description='Use simulation (Gazebo) clock if true'
    )
    declare_config_path_cmd = DeclareLaunchArgument(
        'config_path', default_value=default_config_path,
        description='Yaml config file path'
    )
    decalre_config_file_cmd = DeclareLaunchArgument(
        'config_file', default_value='mid360.yaml',
        description='Config file'
    )
    declare_rviz_cmd = DeclareLaunchArgument(
        'rviz', default_value='true',
        description='Use RViz to monitor results'
    )
    declare_rviz_config_path_cmd = DeclareLaunchArgument(
        'rviz_cfg', default_value=default_rviz_config_path,
        description='RViz config file path'
    )

    fast_lio_node = Node(
        package='fast_lio',
        executable='fastlio_mapping',
        parameters=[PathJoinSubstitution([config_path, config_file]),
                    {'use_sim_time': use_sim_time}],
        output='screen'
    )
    rviz_node = Node(
        package='rviz2',
        executable='rviz2',
        arguments=['-d', rviz_cfg],
        condition=IfCondition(rviz_use)
    )

    ld = LaunchDescription()
    ld.add_action(declare_use_sim_time_cmd)
    ld.add_action(declare_config_path_cmd)
    ld.add_action(decalre_config_file_cmd)
    ld.add_action(declare_rviz_cmd)
    ld.add_action(declare_rviz_config_path_cmd)

    ld.add_action(livox_driver)
    ld.add_action(fast_lio_node)
    ld.add_action(rviz_node)

    return ld
```

#### （7）里程计
odometry功能包，只用listener功能，直接启动就行

### 3. 启动功能包
```bash
# 先启动
ros2 launch fast_lio start.launch.py（这就是那个合并文件）
可以设置rviz false  ->  ros2 launch fast_lio start.launch.py rviz:=false
也可以直接启动另一个无显示的launch文件 -> ros2 launch fast_lio start_no_rviz.launch.py

# 后启动
ros2 launch odometry odometry_listener_launch.py
```

### 4. 驱动层和应用层
fast_lio启动需要依赖livox_ros_driver2，但是livox_ros_driver2属于驱动，和fast_li这种应用类的放在一起容易出问题，因此我们需要让应用层能链接到驱动层
```bash
cd ~/ros/ws_livox/src/livox_ros_driver2
chmod +x build.sh
source /opt/ros/humble/setup.bash
bash build.sh humble
```

验证是否成功
```bash
source /opt/ros/humble/setup.bash
source ~/ros/ws_livox/install/setup.bash
ros2 pkg list | grep livox_ros_driver2
```

如果能看到`livox_ros_driver2`，说明驱动层没问题

把驱动层自动加入环境，使其能自动在终端生效
```bash
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
echo "source ~/ws_driver/install/setup.bash" >> ~/.bashrc
source ~/.bashrc
```