# ROS 2

大概五部分内容

1、基础篇——学会用ROS 2

2、建模仿真篇——从零创建一个移动机器人模型

3、导航篇——让机器人自己动起来

4、实体机器人篇——从零搭建一个实体机器人

5、ROS 2进阶篇——深入掌握ROS 2



## ROS 2 基本命令

~~~python
ros2 node list	用于查看当前的节点列表
ros2 node info	ROS2命令行工具节点下的另一个命令（返回节点的订阅者、发布者和服务等相关信息）
ros2 run		通过AMENT_PREFIX_PATH环境变量的值来查找功能包（默认是ROS2系统的安装目录）
ros2 pkg create	ROS2命令行工具pkg模块下用于创建功能包的命令
ros2 topic echo	是topic模块下用于输出话题数据的命令
ros2 interface show	用于输出接口的定义内容
colcon build --symlink-install
ros2 service list 用于查看服务列表    -t 该参数表示显示服务的接口类型
ros2 param list	查看当前所有节点的参数列表
ros2 param describe ---- 查看指定节点的具体参数描述
~~~



## 第一章 启程

## 1.1 ROS

> ROS本质上其实就是用于快速搭建机器人的软件库（核心是通信）和工具集
>
> 追求稳定、安全和实时的通信能力

## 1.2 开发环境搭建

### 1.2.1 安装虚拟机

### 1.2.2 在虚拟机中安装Ubuntu 22.04

### 1.2.3 安装 ROS2

~~~ python
sudo apt update(可能需要输入用户密码)
wget http://fishros.com/install -O fishros && bash fishros
后续看系统提示

安装完成后直接关闭当前终端（一定），按 Ctrl+Alt+T 打开一个新的终端，查看显示，正常就说明ros2已经安装成功
~~~



## 1.3 运行第一个机器人

小tip：在终端中，当输入命令时可以按Tab键进行自动补全

### 1.3.1 启动海龟模拟器

启动指令

~~~ python
ros2 run turtlesim  turtlesim_node

ros2 和 run 表示使用ros2运行程序
turtlesim是一个程序包的名称，下面包含多个可执行程序，turtlesim_node就是其中之一
~~~

### 1.3.2 使用键盘控制海龟

控制指令

~~~ python
ros2 run turtlesim turtle_teleop_key

然后根据提示和方向键控制海龟
~~~

### 1.3.2 海龟例子的简单分析

~~~ python
不要关闭模拟器和键盘控制终端，再次打开一个新的终端
输入
rqt
打开调试工具
接着选择 Plugins —— Introspection —— Node Graph ，打开后单击左上角或右上角刷新（reload按钮），获取当前系统最新的节点关系
~~~

图中有一条线，从键盘控制节点/telrop_turtle（起点，即话题的发布者）指向海龟节点/turtlesim（终点，即话题发订阅者），该线上标记着/turtle1/cmd_vel，这就是话题名称

海龟例子是用话题通信进行连接的



## 1.4 Linux基础

### 1.4.1 Linux终端基础操作

~~~ python
Ctrl+Alt+T	打开终端
pwd			查看终端当前目录
cd /		进入根目录
ls			查看当前目录下的文件
cd ~		回到主目录（默认用户）

Ctrl+C		打断当前终端运行的程序
~~~

~~~python
cd ~
mkdir chapt1	在主目录下创建chapt1文件夹
cd chapt1		从主目录进入chapt1
touch hello_world.txt	创建空白文件
pwd				查看当前路径
ls				查看chapt1目录下所有文件

使用nano工具来队文件进行编辑
nano hello-world.txt
Ctrl+G	帮助
Ctrl+O	写入
Ctrl+W	搜索
Ctrl+K	剪切
Ctrl+X	离开
Ctrl+R	读档
Ctrl+\	替换
Ctrl+U	黏贴

cat hello_world.txt		查看文件内容
rm hello_world.txt		删除文件

rm --help			rm命令使用帮助
ros2 run --help		ros2 run命令使用帮助
~~~



### 1.4.2 在Linux中安装软件

### 1.4.3 在Linux中编写程序

在任意终端中输入code就可以打开VS Code

Ctrl+Shift+~	在VSCode中打开集成终端

Ctrl+Shift+5	在VSCode原有的终端旁添加一个新的终端

***python***

~~~ python
python3 hello_world.py
运行python文件
~~~

***C++***

基本框架

~~~python
#include "iostream"
int main()
{
    std::cout << " " << std::endl;
    return 0;
}
~~~

运行程序

~~~python
g++ hello_world.cpp
然后ls查看文件，会发现生成一个a.out文件，并且该文件名称是绿色，表示是可执行文件
./aout	执行文件
~~~

使用g++来编译简单的代码非常方便，但对于需要各种依赖的复杂代码，使用CMake工具更加方便

~~~python
在chapt1目录下新建CMakeLists.txt文件
在文件中输入
cmake_minimum_required (VERSION 3.8)	//用于构建当前文件最低的CMake版本
project (HelloWorld)	//声明工程的名字
add_executable(learn_cmake hello_world.cpp)		
//添加一个可执行文件 learn_cmake表示可执行文件的名字， hello_world.cpp是可执行文件相对CMakeLists.txt文件的路径
~~~

编写并保存后，在终端进入chapt1目录

~~~python
cmake .
用于将CMakeLists.txt转换为Makefile
cmake命令用于构建CMakeLists.txt，后面的参数“.”表示CMakeLists.txt在当前终端同级目录搜索CMakeLists.txt文件
构建完成后会在当前目录生成结果文件，其中Makefile文件可以被make命令读取并进行代码编译

继续在上面的终端中输入
make
完成编译
make命令会调用编译器将代码转换成可执行文件，运行完查看当前目录可以看到生成的learn_cmake可执行文件

输入
./learn_make
zhi'xing
~~~

### 1.4.4 环境变量

~~~python
echo $ROS_DISTRO	查看当前终端配置的ROS版本
~~~

前面我们使用 ros2 run 运行 turtlesim 程序包下的 turtlesim_node 时，ros2 run 会先读取环境变量 AMENT_PREFIX_PATH 的值，然后到该环境变量下的 lib 目录内查找功能包和可执行文件

~~~python
echo $AMENT_PREFIX_PATH		查看AMENT_PREFIX_PATH环境变量的值

查看turtlesim程序包位置
ls $AMENT_PREFIX_PATH/lib | grep turtlesim

查看turtlesim目录下的所有内容
ls $AMENT_PREFIX_PATH/lib/turtlesim

直接运行turtlesim_node可执行文件
$AMENT_PREFIX_PATH/lib/turtlesim/turtlesim_node
~~~

可以通过export命令在Linux中设置环境变量

~~~python
eg.
export AMENT_PREFIX_PATH=/opt/ros
~~~



## 第二章 ROS 2 基础入门——从第一个节点开始

## 2.1编写第一个节点

### 2.1.1 Python

ros2_python_node.py

~~~python
import rclpy # 导入ROS2提供的Python版本客户端库rclpy
from rclpy.node import Node	# 从rclcpp库的node模块中导入Node类

def main():
    rclpy.init()	# 在函数里调用rclpy的init方法为接下来的通信分配资源
    node = Node("python_node")	# 创建一个名为python_node的Node类实力
    node.get_logger().info('你好，python节点！')	#通过node实例调用get_logger()获取日志记录器，接着调用日志记录器的info方法输出一句话
    rclpy.spin(node)	# 创建完节点后，使用spin方法启动该节点
    rclpy.shutdown()	#该方法用于清理分配的资源并确认节点是否被关闭

if __name__=="__main__":
    main()
~~~

*spin：会不断地循环检查被其运行的节点是否收到新的话题数据等事件*，直到该节点被关闭为止

还可以查看更多的日志信息

通过环境变量RCUTILS_CONSOLE_OUTPUT_FORMAT修改输出的日志格式

~~~python
export RCUTILS_CONSOLE_OUTPUT_FORMAT=[{function_name}:{line_number}]:{message}
python3 ros2_python_node.py

输出示例：[main:7]:你好，python节点！
~~~

### 2.1.2 C++

ros2_cpp_node.cpp

~~~C++
#include "rclcpp/rclcpp.hpp"

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<rclcpp::Node>("cpp_node");
    RCLCPP_INFO(node->get_logger(), "hello!");
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}


// ::是作用域解析运算符，用于访问命名空间或类中的元素
~~~

注意，使用make命令时会报错，因为头文件rclcpp/rclcpp.hpp不在系统默认头文件目录，而是在ROS2的安装目录下，可以通过CMake指令来为ros2_cpp_node查找并添加依赖，可以在CMakeLists.txt末尾追加以下代码

~~~C++
# 查找rclcpp头文件和库文件路径
find_package(rclcpp REQUIRED)
# 给可执行文件包含头文件
target_include_directories(ros2_cpp_node PUBLIC ${rclcpp_INCLUDE_DIRS})
# 给可执行文件链接库文件
target_link_libraries(ros2_cpp_node ${rclcpp_LIBRARIES})
~~~

而后再使用make指令，运行节点

~~~C++
make
   
./ros2_cpp_node
~~~

查看节点列表及信息

~~~python
ros2 node list
输出：/cpp_node

ros2 node info /cpp_node
用于查看指定节点信息，返回节点的订阅者、发布者和服务等相关信息


安装完C++插件后，会看到包含头文件那一栏出现了红色波浪号，单击该行，VS Code 会出现一个快速修复灯泡，单击“编辑‘ includePath’设置”，跳转到设置界面
在设置界面添加 ROS 2 头文件所在的目录 /opt/ros/${ROS_DISTRO}/include/**，然后单击输入框外的空白处即可保存
需要注意的是，因为该文件只存在于当前目录，所以改变工作目录需要重新配置
~~~



## 2.2 使用功能包组织Python节点

### 2.2.1 在功能包中编写Python节点

在集成终端中输入

~~~python
ros2 pkg create demo_python_pkg --build-type ament_python --license Apache-2.
# ros2 pkg create ROS2命令行工具pkg模块下用于创建功能包的命令
# demo_python_pkg 功能包的名字
# --build-type ament_python 表示指定功能包的类型为ament_python
# --license Apache-2.0 用于声明功能包的开源协议
~~~

在demo_python_pkg/demo_python_pkg目录下新建python_node.py

在文件中输入以下代码（其实和2.1.1中的代码一样）

~~~python
import rclpy
from rclpy.node import Node

def main():
    rclpy.init()
    node = Node("python_node")
    node.get_logger().info('hello!')
    rclpy.spin(node)
    rclpy.shutdown()
~~~

运行main函数——需要告诉功能包main函数的位置

打开demo_python_pkg/setup.py，添加以下代码到console_scripts下，添加位置如下

~~~python
...
 	tests_require=['pytest'],
 	entry_points={
 	'console_scripts': [
 		'python_node = demo_python_pkg.python_node:main', # 此行需要添加
 	],
...
~~~

含义：当执行python_node时就相当于执行demo_python_pkg目录下python_node文件中的main函数

demo_python_pkg/package.xml  添加依赖信息

~~~python
...
 ＜license＞Apache-2.0＜/license＞
 ＜depend＞rclpy＜/depend＞  # 此行添加
 ＜test_depend＞ament_copyright＜/test_depend＞
 ...
 
~~~

~~~python
colcon build
~~~

colcon时ROS2中用于构建功能包的工具

这里使用colcon build就可以构建当前及子目录下的所有功能包

构建后会出现三个文件夹：

build：构建过程中产生的中间文件

install：放置构建结果的文件夹

log：放置构建过程中所产生的各种日志信息

~~~python
source install/setup.bash # 通过source设置环境变量
echo $AMENT_PREFIX_PATH # 通过环境变量查看功能包路径
~~~

***环境变量只对当前的终端上下文有效，打开新终端后需要重新执行source，才能找到节点***

### 2.2.2 功能包结构分析

demo_python_pkg：这个目录的名字和功能包名字保持一致（放置节点代码目录），该文件夹下的__init__.py是Python包的标识文件

resource：放置一些资源

test：测试代码文件，用于防止代码单元测试文件，结合colcon构建工具中的测试相关指 令，可以完成对代码的单元测试并形成报告

LICENSE：功能包的许可证

package.xml：功能包的清单文件（名称、版本编号、功能包管理者、构建类型、许可证和依赖等信息）

setup.cfg：普通文件，用于放置构建Python包时的配置选项

setup.py：Python包的构建脚本文件，其中包含一个setup()函数，用于指定如何构建和安装Python包



## 2.3 使用功能包组织C++节点

### 2.3.1 在功能包中编写C++节点

在集成终端中输入

~~~C++
ros2 pkg create demo_cpp_pkg --build-type ament_cmake --license Apache-2.0
    
    // ros2 pkg create用于创建功能包，demo_cpp_pkg是功能包的名字，--build-type ament_cmake表示指定功能包的构建类型为ament_cmake，--license Apache-2.0用于声明功能包的开源协议
~~~

直接用2.1.2的代码

~~~C++
#include "rclcpp/rclcpp.hpp"

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<rclcpp::Node>("cpp_node");
    RCLCPP_INFO(node->get_logger(), "hello!");
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}
~~~

**一定要**记得注册节点以及添加依赖，将以下内容添加到CMakeLists.txt当中

~~~C++
# find dependencies
find_package(ament_cmake REQUIRED)
# uncomment the following section in order to fill in
    //下面的
# further dependencies manually.
# 1. 查找 rclcpp 头文件和库
find_package (rclcpp REQUIRED)
# 2. 添加可执行文件 cpp_node
add_executable (cpp_node src/cpp_node.cpp)
# 3. 为 cpp_node 添加依赖
ament_target_dependencies (cpp_node rclcpp)
# 4. 将 cpp_node 复制到 install 目录
install (TARGETS
cpp_node
DESTINATION lib/${PROJECT_NAME}
)
    //上面的
# find_package(<dependency> REQUIRED)

~~~

解释

~~~python
find_package：查找依赖
add_executable：添加可执行文件
然后采用ament_cmake提供的ament_target_dependencies指令来添加依赖
install：该指令将编译好的可执行文件复制到install/demo_cpp_pkg/lib/demo_cpp_pkg目录下
然后使用ros2 run才能找到该节点

ament_cmake实际上是CMake的超集
~~~

构建功能包前还需要在清单文件package.xml中添加对rclcpp的依赖声明，如下：

~~~C++
<license>Apache-2.0</license>
    //以下
  <depend>rclcpp</depend>
    //以上（下一行可能要）
  <test_depend>ament_copyright</test_depend>

  <buildtool_depend>ament_cmake</buildtool_depend>
~~~

构建功能包

~~~C++
colcon build  // 实际上也是调用cmake和make完成对代码的编译
    // colcon是ROS2中用于构建功能包的工具，这里使用colcon build可以构建当前及子目录下所有的功能包，若构建时当前目录下不存在build、installl和log这三个目录，则会自动创建，并将构建中间文件、结果和日志放入对应目录中
~~~

运行节点

~~~python
source install/setup.bash
ros2 run demo_cpp_pkg cpp_node
~~~

### 2.3.2 功能包结构分析

include：该目录用于存放C++的头文件

src：代码资源目录，可以放置节点或其他相关代码

CMmakeLists.txt：C/C++构建系统CMake的配置文件

License：功能包的许可证

package.xml：功能包的清单文件



## 2.4 多功能包的最佳实践Workspace

对多个功能包进行组合

在集成终端中输入

~~~C++
mkdir -p chapt2_ws/src
    // -p参数表示递归创建，创建完chapt2_ws后并在该目录下出啊年src文件夹，这样就得到一个workspace
~~~

接着输入

~~~python
mv demo_cpp_pkg/ chapt2_ws/src/
mv demo_python_pkg/ chapt2_ws/src/
rm -rf build/ install/ log/

# 前两句用于将已有的功能包直接移动到chapt2_ws/src/下，后一句将前面编译产生的目录删掉
~~~

进入chapt2/chapt2_ws/目录下

~~~python
colcon build
// colcon build会扫描并构建当前workspace下的所有功能包
~~~

如果像构建指定功能包，下面是示例：

~~~python
colcon build --package-select demo_cpp_pkg
~~~

**有时在同一个workspace下，不同功能包之间会出现依赖情况**

例如demo_python_pkg依赖demo_cpp_pkg的构建结果，此时就需要先构建demo_cpp_pkg，完成后再构建demo_python_pkg

实现这个功能需要在功能包的清单文件中声明依赖关系，如下：

demo_python_pkg/package.xml，添加对demo_cpp_pkg的依赖

~~~C++
...
＜depend＞rclpy＜/depend＞
    //
＜depend＞demo_cpp_pkg＜/depend＞
    //
＜test_depend＞ament_copyright＜/test_depend＞
...
~~~

保存后再次输入colcon build

运行命令后先完成了对demo_cpp_pkg的构建，然后是demo_python_pkg\



## 2.5 ROS 2 基础之编程

### 2.5.1 面向对象编程

C++节点类

在chapt2_ws/src/demo_cpp_pkg/src下新建person_node.cpp

~~~C++
#include <string>
#include "rclcpp/rclcpp.hpp"

class PersonNode : public rclcpp::Node 
    //class关键字定义PersonNode类，使其继承rclcpp::Node
{
private:
    std::string name_;
    int age_;

pubilc:
    PersonNode(const std::string &node_name,
        const std::string &name,
        const int &age) : Node(node_name)
        // 在std：：string后添加&表示传递引用，引用与指针类似，传递引用避免了不必要的数据复制，可以提高代码效率 const限制变量为只读
    {
        this->name_ = nmae;
        this->age_ = age;
    };

    void eat(const std::string &food_name)
    {
        RCLCPP_INFO(this->get_logger(), "I'm %s, I'm %d years old, I'm eating %s",	// 因为RCLCPP_INFO采用的是C风格的格式化输出，所以name_和food_name 需要调用c_str（）将字符串类型转换成C风格类型的字符串
            name_.c_str(), age_, food_name.c_str());
    }
};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node::make_shared<PersonNode>("cpp_node", "ZhangSan", 18);
    node->eat("yuxiangROS");
    rclcpp::spin(node);
    rclcpp::shutdown();

    return 0;
}
~~~

接下来修改CMakeLists.txt，添加person_node节点：

~~~C++
add_executable(person_node src/person_node.cpp)
ament_target_dependencies(person_node rclcpp)
~~~

编译和运行节点

~~~python
colcon build --package-select demo_cpp_pkg
source install/setup.bash
ros2 run demo_cpp_pkg person_node
~~~

### 2.5.2 用得到的C++新特性

自动类型推导和智能指针

1. 自动类型推导

   **auto关键字**

   chapt2_ws/src/demo-cpp_pkg/src/ 新建 learn_auto.cpp

   ~~~C++
   #include <iostream>
   
   int main()
   {
       // 定义三个变量，分别赋值整型、浮点型、字符型
       auto x = 5;
       auto y = 3.14;
       auto z = 'a';
   
       std::cout << x << std::endl;
       std::cout << y << std::endl;
       std::cout << z << std::endl;
   
       return 0;
   }
   ~~~

2. 智能指针（C++1）

   管理动态内存的分配，避免内存泄漏和空指针等问题

   C++11提供了三种智能指针：std::unique_ptr、std::shared_ptr和 std::weak_ptr

   chapt2_ws/src/demo_cpp_pkg/src/ 新建 learn_shared_ptr.cpp

   ~~~C++
   #include <iostream>
   #include <memory>
   
   int main()
   {
       auto p1 = std::make_shared<std::string>("This is a str.");
       std::cout << "p1 count:" << p1.use_count() << ",the address is:" << p1.get() << std::endl;
   
       auto p2 = p1;
       std::cout << "p1 count:" << p1.use_count() << ",the address is:" << p1.get() << std::endl;
       std::cout << "p2 count:" << p2.use_count() << ",the address is:" << p2.get() << std::endl;
   
       p1.reset();
       std::cout << "p1 count:" << p1.use_count() << ",the address is:" << p1.get() << std::endl;
       std::cout << "p2 count:" << p2.use_count() << ",the address is:" << p2.get() << std::endl;
       std::cout << "p2's source is :" << p2->c_str() << std::endl;
   
       return 0;
   }
   ~~~

   智能指针在头文件“memory”的std命名空间中定义

   在主函数里使用std::make_shared创建了一个指向std::string类型的智能指针p1，再输出p1所指向资源的被引用次数p1.use_count（）和内存地址p1.get（），此时p1所指 向的资源只被p1所引用，引用次数应该为1。 

   接着将p1指向的资源分享给p2，此时资源被p1和p2同时引用，资源的引用次数该为2，资源地址不变。 

   最后调用了p1.reset（） 方法，将p1重置，此时p1不再指向原有的资源，p2继续指向资源，此时p1的引用次数变为了0，p2指向资源的引用次数变为了1，输出的p2指向的资源内容依然不变

3. Lambda表达式

   Lambda表达式是C++11引入的一种匿名函数，有自己的语法

   ~~~C++
   [capture list](parameters) -> return_type { function body }
   ~~~

   capture list 表示捕获列表，可以用于捕获外部变量；parameters表示参数列表； return_type 表示返回值类型；function body 表示函数体

   chapt2_ws/src/demo_cpp_pkg/src/ 新建 learn_lambda.cpp

   ~~~C++
   #include <iostream>
   #include <algorithm>
   
   int main()
   {
       auto add = [](int a, int b) -> int { return a + b; };
       int sum = add(3, 5);
       auto print_sum = [sum]() -> void {std::cout << "3 + 5 = " << sum << std::endl; };
       print_sum();
       return 0;
   }
   ~~~

4. 函数包装器std::function

   通用函数包装器，能存储任意可调用对象（函数、函数指针、Lambda表达式等），并提供统一的接口

   chapt2_ws/src/demo_cpp_pkg/src/ 新建 learn_function.cpp

   ~~~C++
   #include <iostream>
   #include <functional>
   
   void save_with_free_fun(const std::string &file_name)
   {
       std::cout << "applying ziyouhanshu, save: " << file_name << std::endl;
   }
   
   class FileSave
   {
   public:
       void save_with_member_fun(const std::string &file_name)
       {
           std::cout << "applying memberfunction, save: " << file_name << std::endl;
       };
   };
   
   int main()
   {
       FileSave file_save;
           auto save_with_lambda_fun = [](const std::string &file_name) -> void
       {
           std::cout << "applying Lambda hanshu, save: " << file_name << std::endl;
       };
   
       // 将自由函数放进function对象中
       std::function<void(const std::string &)> save1 = save_with_free_fun;
       // 将Lambda函数放入function对象中
       std::function<void(const std::string &)> save2 = save_with_lambda_fun;
       // 将成员方法放入function对象中
       std::function<void(const std::string &)> save3 = std::bind(&FileSave::save_with_member_fun, &file_save, std::placeholders::_1);
       // 无论哪种函数都可以使用统一的调用方式
       save1("file.txt");
       save2("file.txt");
       save3("file.txt");
   
       return 0;
   }
   ~~~

   函数包装器在“functional”中定义

### 2.5.3 多线程与回调函数

先下载一个HTTP请求库cpp-httplib

进入chapt2-ws/src/demo_cpp_pkg/include，输入：

~~~Python
git clone https://gitee.com/ohhuo/cpp-httplib.git

# 可能会显示没有git命令，安装即可
sudo apt install git
~~~

在CMakeLists.txt中添加include_directories(include)指令，指定include文件夹为头目录

~~~C++
...
 find_package(rclcpp REQUIRED)
 include_directories(include)
...
 ament_package()
~~~

chapt2_ws/src/demo_cpp_pkg/src 新建 learn_thread.cpp

~~~C++
#include <iostream>
#include <thread>
#include <chrono>
#include <functional>
#include <cpp-httplib/httplib.h>

class Download
{
public:
    void download(const std::string &host, const std::string &path,const std::function<void(const std::string &, const std::string &)> &callback)
    {
        std::cout << "xiancheng ID: " << std::this_thread::get_id() << std::endl;
        httplib::Client client(host);
        auto response = client.Get(path);
        if (response && response->status == 200)
        {
            callback(path, response->body);
        }
    }

    void start_download(const std::string &host, const std::string &path, const std::string<void(const std::string &, const std::string &) -> &callback)
    {
        auto download_fun = std::bind(&Download::download, this, std::placeholders::_1, std::placeholders::_2, std::placeholders::_3);
        std::thread download_thread(download_fun, host, path, callback);
        download_thread.detach();
    };
};

int main()
{
    Download download;
    auto download_finish_callback = [](const std::string &path, const std::string &result) -> void
    {
        std::cout << "download finished: " << path << "total: " << result.length() << "characters, the content: " << result.substr(0, 16) <<std::endl;
    };

    download.start_download("http://localhost:8000", "/novel1.txt", download_finish_callback);
    download.start_download("http://localhost:8000", "/novel2.txt", download_finish_callback);
    download.start_download("http://localhost:8000", "/novel3.txt", download_finish_callback);
    std::this_thread::sleep_for(std::chrono::milliseconds(1000 * 10));
    // 延迟10s，放置程序直接退出，以便所有下载都有足够的时间完成

    return 0;
}
~~~

download 函数有三个参数：第一个是主机地址host；第二个是路径，其实是把完整的网 址拆成前后两部分；第三个是回调函数，当请求成功后调用，传递请求结果

start_download 函数的参数和download 函数相同，在函数体内，首先将成员函数download 变成一个std::function 的对象，接着创建一个thread对象，传入函数、主机地址、路径和回调函数。最后的download_thread. detach 的作用是将线程与当前进程分离，使得线程可以在后台运行

C++的线程和Python不同，创建后会直接运行



# 第三章 订阅和发布——话题通信

## 3.1 话题通信

四个关键点：发布者、订阅者、话题名称、话题类型

![image-20250501160610576](C:\Users\Dai Wanting\AppData\Roaming\Typora\typora-user-images\image-20250501160610576.png)

以海龟模拟器理解话题通信

打开海龟模拟器

~~~Python
ros2 run turtlesim turtlesim_node
~~~

打开新的终端来查看turtlesim节点的信息

~~~Python
ros2 node info /turtlesim
~~~

Subscribers部分是/turtlesim节点订 阅的所有话题，可以看出该节点订阅了名为/turtle1/cmd_vel的话题，用于接收控制指令，它 的消息接口是geometry_msgs/msg/Twist

Publishers 部分下是该节点发布的所有话题，需要关注的话题是/turtle1/pose，该话题用 于发布当前海龟的位置和速度，它的消息接口是turtlesim/msg/Pose

尝试使用命令订阅/turtle1/pose，实时输出海龟当前的位姿

~~~python
ros2 topic echo /turtle1/pose
~~~

x，y是海龟的位置；theta是海龟的朝向；linear_velocity是海龟的线速度；angular_velocity是角速度，逆时针为正，顺时针为负

查看某个话题的具体信息

~~~python
ros2 topic info /turtle/cmd_vel -v
~~~

查看消息接口的详细定义

~~~python
ros2 interface show geometry_msgs/msg/Twist
~~~

使用命令发布线速度

~~~python
ros2 topic pub /turtle1/cmd_vel geometry_msgs/msg/Twist "{linear: {x: 1.0}}"
~~~

**这里一定要非常注意格式！！！很重要！！！**

也可以发布角速度，是一样的

~~~python
ros2 topic pub /turtle1/cmd_vel geometry_msgs/msg/Twist "{angular: {x: 1.0}}"
~~~



## 3.2 C++话题订阅与发布

### 3.2.1 发布速度控制海龟画圆

当海龟模拟器节点运行起来后，会自动生成一只海龟。模拟器节点会订阅名称为/ turtle1/cmd_vel 的话题用于接收控制命令，该话题的接口类型是geometry_msgs/msg/Twist。 订阅的同时，该节点会发布其当前位置，该话题的接口类型是turtlesim/msg/Pose

chapt3/topic_ws/src 

创建 demo_cpp_topic功能包

~~~python
ros2 pkg create demo_cpp_topic --build-type ament-cmake --dependencies rclcpp geometry_msgs turtlesim --license Apache-2.0
~~~

src/demo_cpp_topic/src 下创建turtle_circle.cpp

~~~C++
#include "rclcpp/rclcpp.hpp"
#include "geometry_msgs/msg/twist.hpp"
#include <chrono>
using namespace std::chrono_literals;

class TurtleCircle : public rclcpp::Node
{
private:
    rclcpp::TimerBase::SharedPtr timer_;
    rclcpp::Publisher<geometry_msgs::msg::Twist>::SharedPtr publisher_;

public:
    explicit TurtleCircle(const std::string& node_name) : Node(node_name)
    {
        publisher_ = this->create_publisher<geometry_msgs::msg::Twist>("/turtle1/cmd_vel", 10);
        timer_ = this->create_wall_timer(1000ms, std::bind(&TurtleCircle::timer_callback, this));
    }

private:
    void timer_callback()
    {
        auto msg = geometry_msgs::msg::Twist();
        msg.linear.x = 1.0;
        msg.angular.z = 0.5;
        publisher_->publish(msg);
    }
};

int main(int argc, char *argv[])
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<TurtleCircle>("turtle_square");
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}
~~~

在CMakeLists.txt中添加依赖

~~~C++
add_executable(turtle_circle src/turtle_circle.cpp)
ament_target_dependencies(turtle_circle rclcpp geometry_msgs)

install (TARGETS
  turtle_circle
  DESTINATION lib/${PROJECT_NAME}
)
~~~

保存并构建demo_cpptopic功能包，以及设置source（**一定要记住source改变的环境变量只在当前终端中有效**），运行海龟模拟器，然后运行turtle_circle节点

可以观察到海龟画圈

### 3.3.2 订阅Pose实现闭环控制

闭环控制：通过对输出进行测量和反馈来调节系统的输入，是系统的输出更加接近期望值

src/demo_cpp_topic/src 新建 turtle_control.cpp

~~~C++
#include "geometry_msgs/msg/twist.hpp"
#include "rclcpp/rclcpp.hpp"
#include "turtlesim/msg/pose.hpp"

class TurtleController : public rclcpp::Node
{
public:
    TurtleController() : Node("turtle_controller")
    {
        velocity_publisher_ = this->create_publisher<geometry_msgs::msg::Twist>("/turtle1/cmd_vel", 10);
        pose_subscription_ = this->create_subscription<turtlesim::msg::Pose>("/turtle1/pose", 10, 
        std::bind(&TurtleController::on_pose_received_, this, std::placeholders::_1));
    }

private:
    void on_pose_received_(const turtlesim::msg::Pose::SharedPtr pose)
    {
        // 收到位置计算误差，发布速度指令
        auto message = geometry_msgs::msg::Twist();
        
        // 1.记录当前位置
        double current_x = pose->x;
        double current_y = pose->y;
        RCLCPP_INFO(this->get_logger(), "current location:(x=%f, y=%f)", current_x, current_y);

        // 2.计算与目标之间的距离，以及与当前海龟朝向的角度差
        double distance = std::sqrt((target_x_ - current_x) * (target_x_ - current_x) + (target_y_ - current_y) * (target_y_ - current_y));
        double angle = std::atan2(target_y_ - current_y, target_x_ - current_x) - pose->theta;

        // 3.控制策略：距离大于0.1继续运动，角度差大于0.2则原地旋转，否则直行
        if (distance > 0.1)
        {
            if(fabs(angle) > 0.2)
            {
                message.angular.z = fabs(angle);
            }
            else
            {
                // 通过比例控制器计算输出角度
                message.linear.x = k_ * distance;
            }
        }

        // 4.限制最大值并发布消息
        if (message.linear.x > max_speed_)
        {
            message.linear.x = max_speed_;
        }

        velocity_publisher_->publish(message);
    }

private:
    rclcpp::Subscription<turtlesim::msg::Pose>::SharedPtr pose_subscription_;
    rclcpp::Publisher<geometry_msgs::msg::Twist>::SharedPtr velocity_publisher_;
    double target_x_{1.0};	// 目标位置x，设置默认值1.0
    double target_y_{1.0};	// 目标位置y，设置默认值1.0
    double k_{1.0};  // 比例系数，控制输出 = 误差 * 比例系数
    double max_speed_{3.0};	// 最大线速度，设置默认值3.0
};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<TurtleController>();
    rclcpp::spin(node);
    rclcpp::shutdown();

    return 0;
}
~~~

CMakeLists.txt，对turtle_control节点进行注册

~~~C++
add_executable(turtle_control src/turtle_control.cpp)
ament_target_dependencies(turtle_control rclcpp geometry_msgs turtlesim)
~~~

注意这里因为使用了头文件"turtlesim/msg/pose.hpp"，所以在添加依赖时turtlesim也要加上



## 3.4 话题通信最佳实践

### 3.4.1 完成工程架构设计

colcon build --symlink-install

功能包构建最好在工作空间下完成，生成是build/、install/、log/ 要与src/ 同级，这样colcon build时更方便，且在调用数据时可以避免无法调用的情况

同时msg/ 最好在功能包目录下，与include/ 同级

### 3.4.2 自定义通信接口

chapt3/topic_pratice-ws/src

创建一个接口功能包

~~~python
ros2 pkg create status_interface --build-type ament_cmake --dependencies rosidl_default_generators builtin_interfaces --license Apache-2.0
~~~

builtin_interfaces 是 ROS 2 中已有 的一个消息接口功能包，可以使用其时间接口Time，表示记录信息的时间。rosidl_default_ generators 用于将自定义的消息文件转换为C++、Python源码的模块

topic_pratice_ws/src/status_interfaces/msg/SystemStatus.msg

按照上面的路径新建msg文件夹（**与include同级**），新建SystemStatus.msg文件

~~~C++
builtin_interfaces/Time stamp	// 记录时间戳
string host_name				// 系统名称
float32 cpu_percent				// CPU使用率
float32 memory_percent			// 内存使用率
float32 memory_total			// 内存总量
float32 memory_available		// 剩余有效内存
float64 net_sent				// 网络发送数据总量
float64 net_recv 				// 网络接收数据总量
~~~

得到一个消息接口定义问及那，定义消息文件的语法类似于C++中定义变量

**ROS 2 中，话题消息定义文件需要放到功能包的msg目录下（与include同级），文件名必须以大写字母开头且只能由大小写字母及数字组成**

ROS 2 一共定义了9种数据类型

~~~C++
bool
byte
char
float32, float64
int8, uint8
int16, uint16
int32, uint32
int64, uint64
string
~~~

CMakeLists.txt

~~~C++
find_package(ament_cmake REQUIRED)
find_package(rosidl_default_generators REQUIRED)
find_package(builtin_interfaces REQUIRED)

...
rosidl_generate_interfaces(${PROJECT_NAME}
    "msg/SystemStatus.msg"
    DEPENDENCIES builtin_interfaces
)
...
~~~

最好也在package.xml中添加声明

~~~C++
<license>Apache-2.0</license>
...
<member_of_group>rosidl_interface_packages</member_of_group>
...
<buildtool_depend>ament_cmake</buildtool_depend>
~~~

在package.xml 中添加member_of_group 是为了声明该功能包是一个消息接口功能包， 方便ROS 2对其做额外处理

构建功能包并source修改环境变量

检查接口是否构建成功

~~~C++
ros2 interface show status_interfaces/msg/SystemStatus.msg
~~~

### 3.4.3 系统信息获取与发布

src目录下

~~~python
ros2 pkg create status_publisher --build-type ament_python --dependencies rclpy status_interfaces --license Apache-2.0
~~~

src/ 新建 sys_status_pub.py

~~~python
import rclpy
from rclpy.node import Node
from status_interfaces.msg import SystemStatus
import psutil	# 通过psuti可以获取系统的CPU、内存以及网络信息
import platform	# 通过platform模块可以获取当前主机的名称

class SysStatusPub(Node):
    def __init__(self, node_name):
        super().__init__(node_name)
        self.status_publisher_ = self.create_publisher(
            SystemStatus, 'sys_status', 10)
        self.timer = self.create_timer(1, self.timer_callback)

    def timer_callback(self):
        cpu_percent = psutil.cpu_percent()
        memory_info = psutil.virtual_memory()
        net_io_counters = psutil.net_io_counters()

        msg = SystemStatus()
        msg.stamp = self.get_clock().now().to_msg()
        msg.host_name = platform.node()
        msg.cpu_percent = cpu_percent
        msg.memory_percent = memory_info.percent
        msg.memory_total = memory_info.total / 1024 / 1024
        msg.memory_available = memory_info.available / 1024 / 1024
        msg.net_sent = net_io_counters.bytes_sent / 1024 / 1024
        msg.net_recv = net_io_counters.bytes_recv / 1024 / 1024

        self.get_logger().info(f'publish:{str(msg)}')

def main():
    rclpy.init()
    node = SysStatusPub('sys_status_pub')
    rclpy.spin(node)
    rclpy.shutdown()
~~~

在setup.py中对sys_statu_pub节点进行注册

~~~Python
entry_points={
        'console_scripts': [
            ...
            'sys_status_pub=status_publisher.sys_status_pub:main'
            ...
        ],
    },
~~~

运行系统状态发布节点

~~~python
ros2 run status_publisher sys_status_pub
~~~

还可以通过命令行工具查看话题数据

~~~Python
ros2 topic echo /sys_status
~~~

### 3.4.4 在功能包中使用Qt

具体在3.4.5中

有一点：app.exec和ROS 2 的spin非常相像，都是在方法内不断循环处理事件，因此都会阻塞程序继续往下执行（可以用多线程来）

### 3.4.5 订阅数据并用Qt显示

~~~C++
#include <QApplication>
#include <QLabel>
#include <QString>
#include "rclcpp/rclcpp.hpp"
#include "status_interfaces/msg/system_status.hpp"
using SystemStatus = status_interfaces::msg::SystemStatus;

class SysStatusDisplay : public rclcpp::Node
{
    public:
        SysStatusDisplay() : Node("sys_status_display")
        {
            subscription_ = this->create_subscription<SystemStatus>(
                "sys_status", 10, [&](const SystemStatus::SharedPtr msg) -> void{
                    label_->setText(get_qstr_from_msg(msg)); // 调用get_qstr_from_msg将其转化为QString对象进行显示
                });   // 这里使用Lambda表达式作为回调函数，Lambda表达式的参数列表中的&符号表示它可以通过引用的方式直接捕获外部变量，因此可以在表达式中直接调用label_设置文本
            label_->show();
        }
    QString get_qstr_from_msg(const SystemStatus::SharedPtr msg)
    {
        std::stringstream show_str;
        show_str
            << "==========系统状态可视化显示工具==========\n"
            << "数据时间：\t" << msg->stamp.sec << "\ts\n"
            << "用户名：\t" << msg->host_name << "\t\n"
            << "CPU使用率：\t" << msg->cpu_percent << "\t%\n"
            << "内存使用率：\t" << msg->memory_percent << "\t%\n"
            << "内存总大小：\t" << msg->memory_total << "\tMB\n"
            << "剩余有效内存：\t" << msg->memory_available << "\tMB\n"
            << "网络发送量：\t" << msg->net_sent << "\tMB\n"
            << "网络接收量：\t" << msg->net_recv << "\tMB\n"
            << "======================================\n";
            
        return QString::fromStdString("");
    }

    private:
        rclcpp::Subscription<SystemStatus>::SharedPtr subscription_;
        QLabel* label_;

};
~~~

rclcpp::spin 和 app.exec 都会阻塞程序运行，如果先调用rclcpp::spin，就会导致  app.exec 无法执行，进而无法处理Qt相关事件，最终导致无法正常显示。反之先调用app. exec，就会导致rclcpp::spin 无法执行，同样会导致ROS 2无法正常处理事件，最后无法正 常接收和发送数据。所以在上面的代码中使用了多线程，将spin单独放到一个线程中进行处 理，当界面退出后，app.exec方法退出，此时调用rclcpp::shutdown，spin_thread会自动结束， 程序正常退出

CMakeLists.txt

~~~C++
add_executable(sys_status_display src/sys_status_display.cpp)
target_link_libraries(sys_status_display Qt::Widgets) // 对于非ROS功能包使用Cmake原生指令进行链接库

ament_target_dependencies(sys_status_display rclcpp status_interfaces)

install(TARGETS
  sys_status_display
  DESTINATION lib/${PROJECT_NAME})
~~~



## 3.5 ROS 2 基础之Git入门

### 3.5.1 新建代码仓库

### 3.5.2 学会提交代码

### 3.5.3 学会使用Git忽略文件



# 第四章 服务和参数——深入ROS 2 通信

## 4.1 服务与参数通信介绍

服务是基于请求和响应的双向通信机制，参数主要用于管理节点的设置

在ROS 2 中参数通信主要基于服务通信实现

### 4.1.1 服务通信

~~~python
ros2 service list -t 
# 用于查看服务列表，-t参数表示显示服务的接口类型
~~~

~~~python
返回结果示例：
/spawn [turtlesim/srv/Spawn]
~~~

解说：
一行代表一个服务，前面是服务的名称（/spawn），[]内是服务的接口类型
服务的接口分为请求接口和响应接口

~~~python
ros2 interface show turtlesim/srv/Spawn

返回结果示例：
float32 x
float32 y
float32 theta
stri ng name # Optional.  A unique name will be created and returned if this is 
	empty
---
string name
~~~

由“---”隔开的上半部分为请求接口的定义，下半部分为响应接口的定义

/spawn的作用是产生一直新的海归，请求接口中x、y和theta表示新的海龟所在位置和朝向，name是一个我可选参数，表示新海龟的名字

调用服务新生成的海龟

~~~python
ros2 service call /spawn turtlesim/srv/Spawn "{x: 1, y: 1}"
~~~

service call命令用于调用指定的服务，第一个参数书服务的i孟子，第二个参数是服务的接口类型，第三个参数是Request数据

还可以利用rqt来调用服务

### 4.1.2 基于服务的参数通信

包含parameter的服务是和参数相关的服务

举例查看相关服务

~~~python
ros2 service list -t | grep parameter
~~~

查看当前所有节点的参数列表

~~~python
ros2 param list
~~~

查看指定节点的具体参数描述

~~~python
ros2 param describe /turtlesim background_r
~~~

获取节点的参数值

~~~ python 
ros2 param get /turtlesim background_r
~~~

修改参数的值

~~~python
ros2 param set /turtlesim background_r
~~~

将参数导出到文件

~~~python
ros2 param dump /turtlesim > turtlesim_param.yaml

查看文件
cat turtlesim_param.yaml
~~~

运行节点时指定参数文件

~~~python
ros2 run turtlesim turtlesim_node --params-file turtlesim_param.yaml
~~~

查看参数命令行工具的更多使用方法

~~~python
ros2 param -help
~~~



## 4.2 用Python服务通信实现人脸检测



## 4.3 用C++服务通信做一个巡逻海龟

### 4.3.1 自定义服务接口

src/chapt4_interfaces/srv 新建 Patrol.srv

~~~C++
float32 target_x
float32 target_y
---
int8 SUCCESS = 1
int8 FALL = 0
int8 result
~~~

在CMakeLists.txt中对接口进行注册

~~~c++
// 主要修改内容
rosidl_generate_interfaces(${PROJECT_NAME}
    "srv/Patrol.srv"
    DEPENDENCIES sensor_msgs
)
~~~

检查是否构建成功

~~~
ros2 interface show chapt4_interfaces/srv.Patrol
~~~

### 4.3.2 服务端代码实现

chapt4_ws/src

~~~
ros2 pkg create demo_cpp_service --build-type ament_cmake --dependencies chapt4_interfaces rclcpp geometry_msgs turtlesim --license Apache-2.0
~~~

src/demo_cpp_service/src 新建 turtle_control.cpp

此处利用了3.3.2节闭环控制海龟的代码

~~~C++
#include "geometry_msgs/msg/twist.hpp"
#include "rclcpp/rclcpp.hpp"
#include "turtlesim/msg/pose.hpp"
#include "chapt4_interfaces/srv/patrol.hpp"
using SetParametersResult = rcl_interfaces::msg::SetParametersResult;
// 服务1.添加服务头文件并创建别名
#include "rcl_interfaces/msg/set_parameters_result.hpp"
using Patrol = chapt4_interfaces::srv::Patrol;

class TurtleController : public rclcpp::Node
{
public:
    TurtleController() : Node("turtle_controller")
    {
        velocity_publisher_ = this->create_publisher<geometry_msgs::msg::Twist>("/turtle1/cmd_vel", 10);
        pose_subscription_ = this->create_subscription<turtlesim::msg::Pose>("/turtle1/pose", 10, 
        std::bind(&TurtleController::on_pose_received_, this, std::placeholders::_1));
        // 服务 3. 创建服务
         patrol_server_ = this->create_service<Patrol>(
                "patrol",
                [&](const std::shared_ptr<Patrol::Request> request,
                        std::shared_ptr<Patrol::Response> response) -> void {
                // 判断巡逻点是否在模拟器边界内
                if ((0 < request->target_x && request->target_x < 12.0f)
                    && (0 < request->target_y && request->target_y < 12.0f)) 
                {
                        target_x_ = request->target_x;
                        target_y_ = request->target_y;
                        response->result = Patrol::Response::SUCCESS;
                }
                else
                {
                    response->result = Patrol::Response::FALL;
                }
                });

          //     this->declare_parameter("k", 1.0);
        //         this->declare_parameter("max_speed", 1.0);
        //         this->get_parameter("k", k_);
        //         this->get_parameter("max_speed", max_speed_);

        // parameters_callback_handle_ = this->add_on_set_parameters_callback(
        //     [&](const std::vector<rclcpp::Parameter> &params) -> SetParametersResult
        //     {
        //         for (auto param : params)
        //         {
        //             RCLCPP_INFO(this->get_logger(), "update %s to %f", param.get_name().c_str(), param.as_double());
        //             if (param.get_name() == "k")
        //             {
        //                 k_ = param.as_double();
        //             }
        //             else if (param.get_name() == "max_speed")
        //             {
        //                 max_speed_ = param.as_double();
        //             }
        //         }
        //         auto result = SetParametersResult();
        //         result.successful = true;
        //         return result;
        //     });
    }

private:
    void on_pose_received_(const turtlesim::msg::Pose::SharedPtr pose)
    {
        // 收到位置计算误差，发布速度指令
        auto message = geometry_msgs::msg::Twist();
        
        // 1.记录当前位置
        double current_x = pose->x;
        double current_y = pose->y;
        RCLCPP_INFO(this->get_logger(), "current location:(x=%f, y=%f)", current_x, current_y);

        // 2.计算与目标之间的距离，以及与当前海龟朝向的角度差
        double distance = std::sqrt((target_x_ - current_x) * (target_x_ - current_x) + (target_y_ - current_y) * (target_y_ - current_y));
        double angle = std::atan2(target_y_ - current_y, target_x_ - current_x) - pose->theta;

        // 3.控制策略：距离大于0.1继续运动，角度差大于0.2则原地旋转，否则直行
        if (distance > 0.1)
        {
            if(fabs(angle) > 0.2)
            {
                message.angular.z = fabs(angle);
            }
            else
            {
                // 通过比例控制器计算输出角度
                message.linear.x = k_ * distance;
            }
        }

        // 4.限制最大值并发布消息
        if (message.linear.x > max_speed_)
        {
            message.linear.x = max_speed_;
        }

        velocity_publisher_->publish(message);
    }

private:
    rclcpp::Subscription<turtlesim::msg::Pose>::SharedPtr pose_subscription_;
    rclcpp::Publisher<geometry_msgs::msg::Twist>::SharedPtr velocity_publisher_;
    // 服务2.添加Patrol类型服务共享指针patrol_server_为成员变量
    rclcpp::Service<Patrol>::SharedPtr patrol_server_;
    double target_x_{1.0};	// 目标位置x，设置默认值1.0
    double target_y_{1.0};	// 目标位置y，设置默认值1.0
    double k_{1.0};  // 比例系数，控制输出 = 误差 * 比例系数
    double max_speed_{3.0};	// 最大线速度，设置默认值3.0

   // OnSetParametersCallbackHandle::SharedPtr parameters_callback_handle_;
};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<TurtleController>();
    rclcpp::spin(node);
    rclcpp::shutdown();

    return 0;
}
~~~

CMakeLists.txt

~~~C++
add_executable(turtle_control src/turtle_control.cpp)
ament_target_dependencies(turtle_control
  rclcpp
  geometry_msgs
  turtlesim
  chapt4_interfaces
)
install(TARGETS
  turtle_control
  DESTINATION lib/${PROJECT_NAME}
)
~~~

构建——启动海龟模拟器——使用命令行或rqt来请求服务进行测试

~~~
ros2 service call /patrol chapt4_interfaces/srv/Patrol "{target_x:10.0, target_y: 10.0}"
~~~

可以看到服务端正常返货，海龟前往目标位置

### 4.3.3 客户端

src/demo_cpp_service 新建patrol_client.cpp

~~~C++
#include <cstdlib>
#include <ctime>
#include "rclcpp/rclcpp.hpp"
#include "chapt4_interfaces/srv/patrol.hpp"
#include <chrono>
//#include "rcl_interfaces/msg/parameter.hpp"
//#include "rcl_interfaces/msg/parameter_value.hpp"
//#include "rcl_interfaces/msg/parameter_type.hpp"
//#include "rcl_interfaces/srv/set_parameters.hpp"
using namespace std::chrono_literals;
using Patrol = chapt4_interfaces::srv::Patrol;
//using SetP = rcl_interfaces::srv::SetParameters;

class PatrolClient : public rclcpp::Node
{
    public:
        PatrolClient() : Node("patrol_client")
        {
            patrol_client_ = this->create_client<Patrol>("patrol");
            timer_ = this->create_wall_timer(10s, std::bind(&PatrolClient::timer_callback, this));
            srand(time(NULL)); // 初始化随机数种子，使用当前时间作为种子
        }
    
    // 定时发送服务请求
        void timer_callback()
        {
            while (!patrol_client_->wait_for_service(std::chrono::seconds(1)))
            {
                //等待时检测到rclcpp的状态
                if (!rclcpp::ok())
                {
                    RCLCPP_ERROR(this->get_logger(), "interuppted while waiting");
                    return;
                }
                RCLCPP_INFO(this->get_logger(), "waiting for the client");
            }
            // 构造请求的对象
            auto request = std::make_shared<Patrol::Request>();
            request->target_x = rand() % 15;
            request->target_y = rand() % 15;
            RCLCPP_INFO(this->get_logger(), "request for patrol:(%f, %f)", request->target_x, request->target_y);
            // 发送异步请求，然后等待返回，返回时嗲用回调函数
            patrol_client_->async_send_request
            (/* code */
                request,
                [&](rclcpp::Client<Patrol>::SharedFuture result_future) -> void {
                    auto response = result_future.get();
                    if (response->result == Patrol::Response::SUCCESS)
                    {
                        RCLCPP_INFO(this->get_logger(), "the target point proccess is succeed");
                    }
                    else if (response->result == Patrol::Response::FALL)
                    {
                        RCLCPP_INFO(this->get_logger(), "the target point proccess is failed");
                    }
                });
        }

        std::shared_ptr<SetP::Response> call_set_parameters(
        //     rcl_interfaces::msg::Parameter &parameter)
        //     {
        //         auto param_client = this->create_client<SetP>("/turtle_controller/set_parameters");
        //         while (!param_client->wait_for_service(std::chrono::seconds(1)))
        //         {
        //             if (!rclcpp::ok())
        //             {
        //                 RCLCPP_ERROR(this->get_logger(), "interuppted while waiting for service");
        //                 return nullptr;
        //             }
        //             RCLCPP_INFO(this->get_logger(), "waiting for canshu service");
        //         }
        //         auto request = std::make_shared<SetP::Request>();
        //         request->parameters.push_back(parameter);
        //         auto future = param_client->async_send_request(request);
        //         rclcpp::spin_until_future_complete(this->get_node_base_interface(), future);
        //         auto response = future.get();
        //         return response;
        //     }


        // void update_server_param_k(double k)
        // {
        //     auto param = rcl_interfaces::msg::Parameter();
        //     param.name = "k";
        //     auto param_value = rcl_interfaces::msg::ParameterValue();
        //     param_value.type = rcl_interfaces::msg::ParameterType::PARAMETER_DOUBLE;
        //     param_value.double_value = k;
        //     param.value = param_value;  
        //     auto response = call_set_parameters(param);
        //     if (response = nullptr)
        //     {
        //         RCLCPP_WARN(this->get_logger(), "canshu xiugai failed");
        //         return;
        //     } 
        //     else
        //     {
        //         for (auto result : response->results)
        //         {
        //             if (result.successful)
        //             {
        //                 RCLCPP_INFO(this->get_logger(), "canshu k biancheng %f", k);
        //             }
        //             else
        //             {
        //                 RCLCPP_WARN(this->get_logger(), "why canshu k update failing:%s", result.reason.c_str());
        //             }
        //         }
                
        //     }                                                                                                                                                                                                                                                                                                                                                                                               
        // }


    private:
        rclcpp::TimerBase::SharedPtr timer_;
        rclcpp::Client<Patrol>::SharedPtr patrol_client_;

};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<PatrolClient>();
    //node->update_server_param_k(1.5);
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}
~~~

CMakeLists.txt

~~~C++
add_executable(patrol_client src/patrol_client.cpp)
ament_target_dependencies(patrol_client
  rclcpp
  geometry_msgs
  turtlesim
  chapt4_interfaces
)

install(TARGETS
  turtle_control
  patrol_client
  DESTINATION lib/${PROJECT_NAME}
)
~~~

构建——启动海龟——启动turtle_control——启动patrol_client

~~~
ros2 run demo_cpp_service patrol_client
~~~



## 4.4 在Python节点中使用参数



## 4.5 在C++节点中使用参数

### 4.5.1 参数声明与设置

src/demo_cpp_service/src/turtle_control.cpp添加代码（这里直接附上完整代码）

~~~C++
#include "geometry_msgs/msg/twist.hpp"
#include "rclcpp/rclcpp.hpp"
#include "turtlesim/msg/pose.hpp"
#include "chapt4_interfaces/srv/patrol.hpp"
#include "rcl_interfaces/msg/set_parameters_result.hpp"
using Patrol = chapt4_interfaces::srv::Patrol;
using SetParametersResult = rcl_interfaces::msg::SetParametersResult;

class TurtleController : public rclcpp::Node
{
public:
    TurtleController() : Node("turtle_controller")
    {
        velocity_publisher_ = this->create_publisher<geometry_msgs::msg::Twist>("/turtle1/cmd_vel", 10);
        pose_subscription_ = this->create_subscription<turtlesim::msg::Pose>("/turtle1/pose", 10, 
        std::bind(&TurtleController::on_pose_received_, this, std::placeholders::_1));
         patrol_server_ = this->create_service<Patrol>(
                "patrol",
                [&](const std::shared_ptr<Patrol::Request> request,
                        std::shared_ptr<Patrol::Response> response) -> void {
                // 判断巡逻点是否在模拟器边界内
                if ((0 < request->target_x && request->target_x < 12.0f)
                    && (0 < request->target_y && request->target_y < 12.0f)) 
                {
                        target_x_ = request->target_x;
                        target_y_ = request->target_y;
                        response->result = Patrol::Response::SUCCESS;
                }
                else
                {
                    response->result = Patrol::Response::FALL;
                }
                });

                this->declare_parameter("k", 1.0);
                this->declare_parameter("max_speed", 1.0);
                this->get_parameter("k", k_);
                this->get_parameter("max_speed", max_speed_);

        // parameters_callback_handle_ = this->add_on_set_parameters_callback(
        //     [&](const std::vector<rclcpp::Parameter> &params) -> SetParametersResult
        //     {
        //         for (auto param : params)
        //         {
        //             RCLCPP_INFO(this->get_logger(), "update %s to %f", param.get_name().c_str(), param.as_double());
        //             if (param.get_name() == "k")
        //             {
        //                 k_ = param.as_double();
        //             }
        //             else if (param.get_name() == "max_speed")
        //             {
        //                 max_speed_ = param.as_double();
        //             }
        //         }
        //         auto result = SetParametersResult();
        //         result.successful = true;
        //         return result;
        //     });
    }

private:
    void on_pose_received_(const turtlesim::msg::Pose::SharedPtr pose)
    {
        // 收到位置计算误差，发布速度指令
        auto message = geometry_msgs::msg::Twist();
        
        // 1.记录当前位置
        double current_x = pose->x;
        double current_y = pose->y;
        RCLCPP_INFO(this->get_logger(), "current location:(x=%f, y=%f)", current_x, current_y);

        // 2.计算与目标之间的距离，以及与当前海龟朝向的角度差
        double distance = std::sqrt((target_x_ - current_x) * (target_x_ - current_x) + (target_y_ - current_y) * (target_y_ - current_y));
        double angle = std::atan2(target_y_ - current_y, target_x_ - current_x) - pose->theta;

        // 3.控制策略：距离大于0.1继续运动，角度差大于0.2则原地旋转，否则直行
        if (distance > 0.1)
        {
            if(fabs(angle) > 0.2)
            {
                message.angular.z = fabs(angle);
            }
            else
            {
                // 通过比例控制器计算输出角度
                message.linear.x = k_ * distance;
            }
        }

        // 4.限制最大值并发布消息
        if (message.linear.x > max_speed_)
        {
            message.linear.x = max_speed_;
        }

        velocity_publisher_->publish(message);
    }

private:
    rclcpp::Subscription<turtlesim::msg::Pose>::SharedPtr pose_subscription_;
    rclcpp::Publisher<geometry_msgs::msg::Twist>::SharedPtr velocity_publisher_;
    rclcpp::Service<Patrol>::SharedPtr patrol_server_;
    double target_x_{1.0};	// 目标位置x，设置默认值1.0
    double target_y_{1.0};	// 目标位置y，设置默认值1.0
    double k_{1.0};  // 比例系数，控制输出 = 误差 * 比例系数
    double max_speed_{3.0};	// 最大线速度，设置默认值3.0

    OnSetParametersCallbackHandle::SharedPtr parameters_callback_handle_;
};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<TurtleController>();
    rclcpp::spin(node);
    rclcpp::shutdown();

    return 0;
}
~~~

构建运行节点后，使用命令行查看参数

### 4.5.2 接收参数事件（订阅）

turtle_control.cpp（此处附上完整代码）

~~~C++
#include "geometry_msgs/msg/twist.hpp"
#include "rclcpp/rclcpp.hpp"
#include "turtlesim/msg/pose.hpp"
#include "chapt4_interfaces/srv/patrol.hpp"
#include "rcl_interfaces/msg/set_parameters_result.hpp"
using Patrol = chapt4_interfaces::srv::Patrol;
using SetParametersResult = rcl_interfaces::msg::SetParametersResult;

class TurtleController : public rclcpp::Node
{
public:
    TurtleController() : Node("turtle_controller")
    {
        velocity_publisher_ = this->create_publisher<geometry_msgs::msg::Twist>("/turtle1/cmd_vel", 10);
        pose_subscription_ = this->create_subscription<turtlesim::msg::Pose>("/turtle1/pose", 10, 
        std::bind(&TurtleController::on_pose_received_, this, std::placeholders::_1));
         patrol_server_ = this->create_service<Patrol>(
                "patrol",
                [&](const std::shared_ptr<Patrol::Request> request,
                        std::shared_ptr<Patrol::Response> response) -> void {
                // 判断巡逻点是否在模拟器边界内
                if ((0 < request->target_x && request->target_x < 12.0f)
                    && (0 < request->target_y && request->target_y < 12.0f)) 
                {
                        target_x_ = request->target_x;
                        target_y_ = request->target_y;
                        response->result = Patrol::Response::SUCCESS;
                }
                else
                {
                    response->result = Patrol::Response::FALL;
                }
                });

                this->declare_parameter("k", 1.0);
                this->declare_parameter("max_speed", 1.0);
                this->get_parameter("k", k_);
                this->get_parameter("max_speed", max_speed_);

        parameters_callback_handle_ = this->add_on_set_parameters_callback(
            [&](const std::vector<rclcpp::Parameter> &params) -> SetParametersResult
            {
                for (auto param : params)
                {
                    RCLCPP_INFO(this->get_logger(), "update %s to %f", param.get_name().c_str(), param.as_double());
                    if (param.get_name() == "k")
                    {
                        k_ = param.as_double();
                    }
                    else if (param.get_name() == "max_speed")
                    {
                        max_speed_ = param.as_double();
                    }
                }
                auto result = SetParametersResult();
                result.successful = true;
                return result;
            });
    }

private:
    void on_pose_received_(const turtlesim::msg::Pose::SharedPtr pose)
    {
        // 收到位置计算误差，发布速度指令
        auto message = geometry_msgs::msg::Twist();
        
        // 1.记录当前位置
        double current_x = pose->x;
        double current_y = pose->y;
        RCLCPP_INFO(this->get_logger(), "current location:(x=%f, y=%f)", current_x, current_y);

        // 2.计算与目标之间的距离，以及与当前海龟朝向的角度差
        double distance = std::sqrt((target_x_ - current_x) * (target_x_ - current_x) + (target_y_ - current_y) * (target_y_ - current_y));
        double angle = std::atan2(target_y_ - current_y, target_x_ - current_x) - pose->theta;

        // 3.控制策略：距离大于0.1继续运动，角度差大于0.2则原地旋转，否则直行
        if (distance > 0.1)
        {
            if(fabs(angle) > 0.2)
            {
                message.angular.z = fabs(angle);
            }
            else
            {
                // 通过比例控制器计算输出角度
                message.linear.x = k_ * distance;
            }
        }

        // 4.限制最大值并发布消息
        if (message.linear.x > max_speed_)
        {
            message.linear.x = max_speed_;
        }

        velocity_publisher_->publish(message);
    }

private:
    rclcpp::Subscription<turtlesim::msg::Pose>::SharedPtr pose_subscription_;
    rclcpp::Publisher<geometry_msgs::msg::Twist>::SharedPtr velocity_publisher_;
    rclcpp::Service<Patrol>::SharedPtr patrol_server_;
    double target_x_{1.0};	// 目标位置x，设置默认值1.0
    double target_y_{1.0};	// 目标位置y，设置默认值1.0
    double k_{1.0};  // 比例系数，控制输出 = 误差 * 比例系数
    double max_speed_{3.0};	// 最大线速度，设置默认值3.0

    OnSetParametersCallbackHandle::SharedPtr parameters_callback_handle_;
};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<TurtleController>();
    rclcpp::spin(node);
    rclcpp::shutdown();

    return 0;
}
~~~

构建和运行节点，使用命令行设置参数

~~~
ros2 param set ---------
~~~

还可以使用代码清单设置自身节点参数

~~~C++
this->set_parameter(rclcpp::Parameter("k", 2.0))
~~~

### 4.5.3 修改其他节点的参数

patrol_client.cpp

通过服务设置其他节点参数

~~~C++
#include <cstdlib>
#include <ctime>
#include "rclcpp/rclcpp.hpp"
#include "chapt4_interfaces/srv/patrol.hpp"
#include <chrono>
#include "rcl_interfaces/msg/parameter.hpp"
#include "rcl_interfaces/msg/parameter_value.hpp"
#include "rcl_interfaces/msg/parameter_type.hpp"
#include "rcl_interfaces/srv/set_parameters.hpp"
using namespace std::chrono_literals;
using Patrol = chapt4_interfaces::srv::Patrol;
using SetP = rcl_interfaces::srv::SetParameters;

class PatrolClient : public rclcpp::Node
{
    public:
        PatrolClient() : Node("patrol_client")
        {
            patrol_client_ = this->create_client<Patrol>("patrol");
            timer_ = this->create_wall_timer(10s, std::bind(&PatrolClient::timer_callback, this));
            srand(time(NULL));
        }
        void timer_callback()
        {
            while (!patrol_client_->wait_for_service(std::chrono::seconds(1)))
            {
                if (!rclcpp::ok())
                {
                    RCLCPP_ERROR(this->get_logger(), "interuppted while waiting");
                    return;
                }
                RCLCPP_INFO(this->get_logger(), "waiting for the client");
            }
            auto request = std::make_shared<Patrol::Request>();
            request->target_x = rand() % 15;
            request->target_y = rand() % 15;
            RCLCPP_INFO(this->get_logger(), "request for patrol:(%f, %f)", request->target_x, request->target_y);
            patrol_client_->async_send_request
            (/* code */
                request,
                [&](rclcpp::Client<Patrol>::SharedFuture result_future) -> void {
                    auto response = result_future.get();
                    if (response->result == Patrol::Response::SUCCESS)
                    {
                        RCLCPP_INFO(this->get_logger(), "the target point proccess is succeed");
                    }
                    else if (response->result == Patrol::Response::FALL)
                    {
                        RCLCPP_INFO(this->get_logger(), "the target point proccess is failed");
                    }
                });
        }

        std::shared_ptr<SetP::Response> call_set_parameters(
            rcl_interfaces::msg::Parameter &parameter)
            {
            // 创建服务端等待服务上线
                auto param_client = this->create_client<SetP>("/turtle_controller/set_parameters");
                while (!param_client->wait_for_service(std::chrono::seconds(1)))
                {
                    if (!rclcpp::ok())
                    {
                        RCLCPP_ERROR(this->get_logger(), "interuppted while waiting for service");
                        return nullptr;
                    }
                    RCLCPP_INFO(this->get_logger(), "waiting for canshu service");
                }
            // 创建请求对象
                auto request = std::make_shared<SetP::Request>();
                request->parameters.push_back(parameter);
            // 异步调用、等待并返回响应结果
                auto future = param_client->async_send_request(request);
                rclcpp::spin_until_future_complete(this->get_node_base_interface(), future);
                auto response = future.get();
                return response;
            }


        void update_server_param_k(double k)
        {
            // 创建一个参数对象
            auto param = rcl_interfaces::msg::Parameter();
            param.name = "k";
            // 创建参数对象并赋值
            auto param_value = rcl_interfaces::msg::ParameterValue();
            param_value.type = rcl_interfaces::msg::ParameterType::PARAMETER_DOUBLE;
            param_value.double_value = k;
            param.value = param_value;  
            //请求更新参数并处理
            auto response = call_set_parameters(param);
            if (response = nullptr)
            {
                RCLCPP_WARN(this->get_logger(), "canshu xiugai failed");
                return;
            } 
            else
            {
                for (auto result : response->results)
                {
                    if (result.successful)
                    {
                        RCLCPP_INFO(this->get_logger(), "canshu k biancheng %f", k);
                    }
                    else
                    {
                        RCLCPP_WARN(this->get_logger(), "why canshu k update failing:%s", result.reason.c_str());
                    }
                }
                
            }                                                                                                                                                                                                                                                                                                                                                                                               
        }

    private:
        rclcpp::TimerBase::SharedPtr timer_;
        rclcpp::Client<Patrol>::SharedPtr patrol_client_;

};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<PatrolClient>();
    node->update_server_param_k(1.5);
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}
~~~



## 4.6 使用launch启动脚本

### 4.6.1 使用launch启动多个节点

ROS 2 支持使用Python、XML、YAML三种格式编写Launch脚本，但是Python更加灵活

src/demo_cpp_service 新建launch文件夹 新建demo.launch.py文件

~~~python
import launch
import launch_ros

def generate_launch_description():
    action_node_turtle_control = launch_ros.actions.Node(
        package='demo_cpp_service',
        executable='turtle_control',
        output='screen',
    )
    action_node_patrol_client = launch_ros.actions.Node(
        package='demo_cpp_service',
        executable='patrol_client',
        output='log',
    )
    action_node_turtlesim_node = launch_ros.actions.Node(
        package='turtlesim',
        executable='turtlesim_node',
        output='both',
    )

    launch_description = launch.LaunchDescription([
        action_node_turtle_control,
        action_node_patrol_client,
        action_node_turtlesim_node
    ])

    return launch_description
~~~

### 4.6.2 使用launch传递参数

在启动节点时，launch还可以将参数传递给节点，我们以给turtle_control传递max_ speed 参数为例

demo.launch.py（此处附上完整代码）

~~~C++
import launch
import launch_ros

def generate_launch_description():
   # 创建参数声明action，用于解析launch命令后的参数
    action_declare_arg_max_speed = launch.actions.DeclareLaunchArgument(
        'launch_max_speed',default_value='2.0')
    action_node_turtle_control = launch_ros.actions.Node(
        package='demo_cpp_service',
        executable='turtle_control',
        # 使用launch中参数launch_nax_speed值替换节点中的max_speed参数值
        parameters=[{'max_speed': launch.substitutions.LaunchConfiguration('launch_max_speed', default='2.0')}],
        output='screen',
    )
    action_node_patrol_client = launch_ros.actions.Node(
        package='demo_cpp_service',
        executable='patrol_client',
        output='log',
    )
    action_node_turtlesim_node = launch_ros.actions.Node(
        package='turtlesim',
        executable='turtlesim_node',
        output='both',
    )

    launch_description = launch.LaunchDescription([
        action_declare_arg_max_speed,
        action_node_turtle_control,
        action_node_patrol_client,
        action_node_turtlesim_node
    ])

    return launch_description
~~~

### 4.6.3 launch使用进阶

三个组件：动作、条件、替换

动作的更多使用方法

~~~python
import launch
import launch_ros
from ament_index_python.packages import get_package_share_directory
def generate_launch_description():
    # 利用 IncludeLaunchDescription 动作包含其他launch文件
    action_include_launch = launch.actions.IncludeLaunchDescription(
        launch.launch_description_sources.PythonLaunchDescriptionSource(
[get_package_share_directory("turtlesim"), "/launch","/multisim.launch.py"]))
    # 利用 ExecuteProcess 动作执行命令行
    action_executeprocess = launch.actions.ExecuteProcess(
cmd= ['ros2','service','call','/turtlesim1/spawn','turtlesim/srv/Spawn','{x: 1, y: 1}'])
    # 利用 LogInfo 动作输出日志
    action_log_info = launch.actions.LogInfo（msg=' 使用 launch 来调用服务生成海龟'）
# 利用定时器动作实现依次启动日志输出和进程执行，并使用GroupAction封装成组合
    action_group = launch.actions.GroupAction([
# 启动描述并返回
     launch.actions.TimerAction(period=2.0,actions=[action_log_info]),
     launch.actions.TimerAction(period=3.0,actions=[action_executeprocess]),]）
    # 
    laun ch_description = launch.LaunchDescription([action_include_launch, action_group])
    return launch_description
~~~

使用条件控制是否生成新的海龟

~~~python
import launch
import launch_ros
from launch.conditions import IfCondition
def generate_launch_description():
    # 声明参数，是否创建新的海龟
    declare_spawn_turtle = launch.actions.DeclarelaunchArgument(
        'spawn_turtle', default_value='False', description=' 是否生成新的海龟 ')
    spawn_turtle = launch.substitutions.launchConfiguration("spawn_turtle")
    action_turtlesim = launch_ros.actions.Node(
        package="turtlesim", executable="turtlesim_node", output="screen"
    )
    # 给日志输出和服务调用添加条件
    action_executeprocess = launch.actions.ExecuteProcess(
        condition=IfCondition(spawn_turtle),
        cmd= ['ros2','service','call','/spawn','turtlesim/srv/Spawn','{x: 1, y: 1}']
     )
    action_log_info = launch.actions.LogInfo(condition=IfCondition(spawn_turtle),
        msg=" 使用 executeprocess 来调用服务生成海龟 ")
    # 利用定时器动作实现依次启动
    action_group = launch.actions.GroupAction([
        launch.actions.TimerAction(period=2.0,actions=[action_log_info]),
        launch.actions.TimerAction(period=3.0,actions=[action_executeprocess]),
    ])
    # 合成启动描述并返回
    launch_description = launch.LaunchDescription([
        declare_spawn_turtle,
        action_turtlesim,
        action_group
    ])
    return launch_description
~~~

在原有的动作上加入condition即可使用条件，在运行launch时，通过追加参数spawn_ turtle:=true 或者 spawn_turtle:=false 就可以控制是否运行生成海龟



# 第五章 ROS 2常用开发工具

## 5.1 坐标变换工具介绍

坐标变换即TF

在ROS 2 中，可以用tf2进行坐标变换的相关处理

### 5.1.1 通过命令行使用TF



![image-20250510222836289](C:\Users\Dai Wanting\AppData\Roaming\Typora\typora-user-images\image-20250510222836289.png)

~~~
ros2 run tf2_ros static_transform_publisher --x 0.1 --y 0.0 --z 0.2 --roll 0.0 --pitch 0.0 --yaw 0.0 --frame-id base_link --child-frame-id base_laser
~~~

*该命令用于运行 tf2_ros 下发布的静态坐标变换可执行文件 static_transform_publisher*

--x 这一串指定base_link到base_laser的平移量

--roll 这一串指定子坐标系相对于父坐标系的旋转量

~~~ 
ros2 run tf2_ros static_transform_publisher --x 0.3 --y 0.0 --z 0.0 --roll 0.0 --pitch 0.0 --yaw 0.0 --frame-id base_laser --child-frame-id wall_point
~~~

两个都发布完成后，可以利用tf2计算 base_link 到 wall_point 之间的关系

~~~
ros2 run tf2_ros tf2_echo base_link wall_point
~~~

*tf2_echo 用于输入两个坐标之间的平移和旋转关系， 第一个参数是父坐标系名称，第二个参数是子坐标系名称*

view_frames也可以查看坐标系连接关系

~~~
ros2 run tf2_tools view_frames
~~~

该命令会将当前所有广播的坐标关系通过图形的方式表示出来，并在档期那目录生成一个PDF文件和一个GV格式文件，PDF如图

![image-20250511130908143](C:\Users\Dai Wanting\AppData\Roaming\Typora\typora-user-images\image-20250511130908143.png)



通过mrpt2工具，可以方便地获取不同姿态表示之间的对应关系和可视化

安装

~~~
sudo apt install ros-humble-mrpt2 -y
3d-rotation-converter
~~~

**但是**，有可能因为我的Ubuntu是22.04，版本过老，mrpt2与我的系统不匹配，也有可能是ROS 2 官方仓库的原因，我无法使用这个命令安装mrpt2，会显示无法定位软件包，后续通过以下命令解决了安装问题

~~~
sudo apt instal ros-humble-mrpt-*
~~~

如以上方法仍不行，可以试一下下面这种，但是因为我用上面的方法已经解决，这个方法的可行性未知，下次我在其他上面试一下（此方法存疑）

从MRPT的PPA安装

~~~
# 添加 MRPT 的 PPA
sudo add-apt-repository ppa：joseluisblancoc/mrpt
sudo apt update

# 安装 MRPT 核心库
sudo apt install libmrpt-dev

# 安装 ROS Humble 的 MRPT 桥接包（存疑）
sudo apt install ros-humble-mrpt-bridge
~~~

### 5.1.2 对TF原理的简单探究

保持5.1.1的静态坐标变换广播不要退出

查看话题命令

~~~
ros2 topic list
~~~

会看到一个叫作/tf_static的话题

查看话题信息

~~~
ros2 topic info /tf_static
~~~



## 5.2 Python中的手眼坐标变换

![image-20250511131510494](C:\Users\Dai Wanting\AppData\Roaming\Typora\typora-user-images\image-20250511131510494.png)

### 5.2.1 通过Python发布静态TF

TF 发布时，旋转表示要使用四元数，所以要将欧拉角转换成四元数形式，ROS 2 中的tf_transformations 库提供该功能

安装该库

~~~
sudo apt install ros-$ROS_DISTRO-tf-transformations
sudo pip3 install transforms3d
~~~

**但是**，官方已经弃用该库（tf_transformations)，也有可能是改名了或者是其他原因，现在直接用transforms3d，代码里面注释掉了原来的库

chapt5/chapt5_ws/src

~~~
ros2 pkg create demo_python_tf --build-type ament_python --dependencies rclpy geometry_msgs tf_ros tf_transformations --license Apache-2.0
~~~

tf_ros 用于发布广播， geometry_msgs 是发布坐标表换所需要的消息接口



chapt5_ws/src/demo_python-tf/demo_python_tf/static_tf_broadcaster.py

~~~python
import math	# 提供角度和弧度函数
import rclpy
from rclpy.node import Node
from tf2_ros import StaticTransformBroadcaster
from geometry_msgs.msg import TransformStamped
# from tf_transformations import quaternion_from_euler
from transforms3d.euler import euler2quat	# 欧拉角转换成四元数

class StaticTFBroadcaster(Node):
    def __init__(self):
        super().__init__('static_tf2_broadcaster')
        self.static_broadcaster_ =  StaticTransformBroadcaster(self)
        self.publish_static_tf()

    def publish_static_tf(self):
        transform = TransformStamped()
        transform.header.stamp = self.get_clock().now().to_msg()
        transform.header.frame_id = "base_link"
        transform.child_frame_id = "camera_link"
        transform.transform.translation.x = 0.5
        transform.transform.translation.y = 0.3
        transform.transform.translation.z = 0.6

        # rotation_quat = quaternion_from_euler(math.radians(180),0, 0)
        rotation_quat = euler2quat(0, 0, math.radians(180), axes='sxyz')
        transform.transform.rotation.x = rotation_quat[0]
        transform.transform.rotation.y = rotation_quat[1]
        transform.transform.rotation.z = rotation_quat[2]
        transform.transform.rotation.w = rotation_quat[3]

        self.static_broadcaster_.sendTransform(transform)
        self.get_logger().info(f'publish TF:{transform}')

def main():
    rclpy.init()
    static_tf_broadcaster = StaticTFBroadcaster()
    rclpy.spin(static_tf_broadcaster)
    rclpy.shutdown()
~~~

注册并构建功能包后，使用tf2_echo查看base_link和camera_link之间的关系

~~~
ros2 run tf2_ros tf2_echo base_link camera_link
~~~

### 5.2.2通过Python发布动态TF

chapt5_ws/src/demo_pyhton_tf/demo_python_tf/dynamic_tf_broadcaster.py

~~~python
import rclpy 
from rclpy.node import Node
from tf2_ros import TransformBroadcaster
from geometry_msgs.msg import TransformStamped
# from tf_transformations import quaternion_from_euler
from transforms3d.euler import euler2quat	# 欧拉角转换成四元数

class DynamicTFBroadcaster(Node):
    def __init__(self):
        super().__init__('dynamic_tf_broadcaster')
        self.tf_broadcaster_ = TransformBroadcaster(self)
        # 动态TF需要持续发布，这里发布频率设置为100HZ，即间隔为0.01s
        self.timer_ = self.create_timer(0.01, self.publish_transform)

    def publish_transform(self):
        transform = TransformStamped()
        transform.header.stamp = self.get_clock().now().to_msg()
        transform.header.frame_id = "camera_link"
        transform.child_frame_id = "bottle_link"
        transform.transform.translation.x = 0.2
        transform.transform.translation.y = 0.0
        transform.transform.translation.z = 0.5
        rotation_quat = euler2quat(0, 0, 0, axes='sxyz')
        transform.transform.rotation.x = rotation_quat[0]
        transform.transform.rotation.y = rotation_quat[1]
        transform.transform.rotation.z = rotation_quat[2]
        transform.transform.rotation.w = rotation_quat[3]
        self.tf_broadcaster_.sendTransform(transform)

def main():
    rclpy.init()
    tf_node = DynamicTFBroadcaster()
    rclpy.spin(tf_node)
    rclpy.shutdown()
~~~



### 5.2.3 通过Python查询TF关系

chapt5_ws/src/demo_python_tf/demo_python_tf/tf_listener.py

~~~python
import rclpy
from rclpy.node import Node
from tf2_ros import TransformListener, Buffer	#（订阅TF数据）、（存储TF数据帧）
#from tf_transformations import euler_from_quaternion
from transforms3d.euler import quat2euler # 四元数转换成欧拉角

class TFListener(Node):
    def __init__(self):
        super().__init__('tf2_listener')
        self.buffer_ = Buffer()
        self.listener_ = TransformListener(self.buffer_, self)
        self.timer_ = self.create_timer(1, self.get_transform)

    def get_transform(self):
        try:
            result = self.buffer_.lookup_transform('base_link', 'bottle_link', rclpy.time.Time(seconds=0), rclpy.time.Duration(seconds=1))
            transform = result.transform
            rotation_euler = quat2euler([
				transform.rotation.w,
                transform.rotation.x,
                transform.rotation.y,
                transform.rotation.z
            ])
            self.get_logger().info(f'pingyi:{transform.translation}, xuanzhuan quaternion:{transform.rotation}, xuanzhuan euler:{rotation_euler}')
        except Exception as e:
            self.get_logger().warn(f'cannot get the transfomation, reason:{str(e)}')

def main():
    rclpy.init()
    node = TFListener()
    rclpy.spin(node)
    rclpy.shutdown()

~~~

![image-20250512214537150](C:\Users\Dai Wanting\AppData\Roaming\Typora\typora-user-images\image-20250512214537150.png)

注册节点并构建功能包后，发布静态和动态TF

运行tf_listener

~~~
ros2 run demo_python_tf tf_listener
~~~



## 5.3 C++中的地图坐标系变换

![image-20250512220545070](C:\Users\Dai Wanting\AppData\Roaming\Typora\typora-user-images\image-20250512220545070.png)

### 5.3.1 通过C++发布静态TF

chapt5_ws/src

~~~
ros2 pkg create demo_cpp_tf --build-type ament_cmake --dependencies rclcpp tf2 tf2_ros geometry_msgs tf2_geometry_msgs --license Apache-2.0
~~~

src/demo_cpp_tf/src/static_tf_broadcaster.cpp

~~~C++
#include <memory>
#include "geometry_msgs/msg/transform_stamped.hpp"  //提供消息接口
#include "rclcpp/rclcpp.hpp"
#include "tf2/LinearMath/Quaternion.h"  // 提供tf2::Quaternion类
#include "tf2_geometry_msgs/tf2_geometry_msgs.hpp"  // 提供消息类型转换函数
#include "tf2_ros/static_transform_broadcaster.h"

class StaticTFBroadcaster : public rclcpp::Node
{
    public:
        StaticTFBroadcaster() : Node("tf_broadcaster_node"){
            // 创建静态广播并发布类
            broadcaster_ = std::make_shared<tf2_ros::StaticTransformBroadcaster>(this);
        this->publish_tf();
        }

        void publish_tf()
        {
            geometry_msgs::msg::TransformStamped transform;
            transform.header.stamp = this->get_clock()->now();
            transform.header.frame_id = "map";
            transform.child_frame_id = "target_point";
            transform.transform.translation.x = 5.0;
            transform.transform.translation.y = 3.0;
            transform.transform.translation.z = 0.0;
            tf2::Quaternion quat;
            quat.setRPY(0, 0, 60 * M_PI / 180);
            transform.transform.rotation = tf2::toMsg(quat);
            broadcaster_->sendTransform(transform);
        }

    private:
        std::shared_ptr<tf2_ros::StaticTransformBroadcaster> broadcaster_;
};

int main(int argc, char** argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<StaticTFBroadcaster>();
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}
~~~

CMakeLists.txt

~~~C++
add_executable(static_tf_broadcaster src/static_tf_broadcaster.cpp)
ament_target_dependencies(static_tf_broadcaster rclcpp tf2 tf2_ros geometry_msgs tf2_geometry_msgs)

install(TARGETS
  static_tf_broadcaster
  DESTINATION lib/${PROJECT_NAME}
)

~~~

### 5.3.2 通过C++发布动态TF

src/demo_cpp_tf/src/dynamic_tf_broadcaster.cpp

~~~C++
#include <memory>
#include "geometry_msgs/msg/transform_stamped.hpp"	// 提供消息接口
#include "rclcpp/rclcpp.hpp"
#include "tf2/LinearMath/Quaternion.h"	// 提供tf2::Quaternion类
#include "tf2_geometry_msgs/tf2_geometry_msgs.hpp" // 提供消息类型转换函数
#include "tf2_ros/transform_broadcaster.h" 	// 提供坐标广播器类
#include <chrono>	// 引入时间相关头文件

// 使用时间单位的字面量，可以在代码中使用s和ms来表示时间
using namespace std::chrono_literals;

class DynamicTFBroadcaster : public rclcpp::Node
{
    public:
        DynamicTFBroadcaster() : Node("dynamic_tf_broadcaster")
        {
            tf_broadcaster_ = std::make_shared<tf2_ros::TransformBroadcaster>(this);
            timer_ = this->create_wall_timer(10ms, std::bind(&DynamicTFBroadcaster::publishTransform, this));
        }

        void publishTransform()
        {
            geometry_msgs::msg::TransformStamped transform;
            transform.header.stamp = this->get_clock()->now();
            transform.header.frame_id = "map";
            transform.child_frame_id = "base_link";
            transform.transform.translation.x = 2.0;
            transform.transform.translation.y = 3.0;
            transform.transform.translation.z = 0.0;
            tf2::Quaternion quat;
            quat.setRPY(0, 0, 30 * M_PI / 180);		// 弧度制欧拉角转四元数
            transform.transform.rotation = tf2::toMsg(quat);	// 转成消息接口类型
            tf_broadcaster_->sendTransform(transform);
        }

    private:
        std::shared_ptr<tf2_ros::TransformBroadcaster> tf_broadcaster_;
        rclcpp::TimerBase::SharedPtr timer_;
};


int main(int argc, char** argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<DynamicTFBroadcaster>();
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}
~~~



### 5.3.3 通过C++查询TF关系

src/demo_cpp_tf/src/tf_listener.cpp

~~~C++
#include <memory>
#include "geometry_msgs/msg/transform_stamped.hpp"
#include "rclcpp/rclcpp.hpp"
#include "tf2/LinearMath/Quaternion.h"
#include "tf2/utils.h"
#include "tf2_geometry_msgs/tf2_geometry_msgs.hpp"
#include "tf2_ros/buffer.h"
#include "tf2_ros/transform_listener.h"
using namespace std::chrono_literals;

class TFListener : public rclcpp::Node
{
    public:
        TFListener() : Node("tf_listener")
        {
            buffer_ = std::make_shared<tf2_ros::Buffer>(this->get_clock());
            listener_ = std::make_shared<tf2_ros::TransformListener>(*buffer_, this);
            timer_ = this->create_wall_timer(5s, std::bind(&TFListener::getTransform, this));
        }

        void getTransform()
        {
            try 
            {
                const auto transform = buffer_->lookupTransform(
                    "base_link", "target_point", this->get_clock()->now(), rclcpp::Duration::from_seconds(1.0f)
                );
                const auto &translation =  transform.transform.translation;
                const auto &rotation = transform.transform.rotation;
                double yaw, pitch, roll;
                tf2::getEulerYPR(rotation, yaw, pitch, roll);
                RCLCPP_INFO(get_logger(), "平移分量:(%f, %f, %f)", translation.x, translation.y, translation.z);
                RCLCPP_INFO(get_logger(), "旋转分量:(%f, %f, %f)", yaw, pitch, roll);
            }
            catch (tf2::TransformException &ex)
            {
                RCLCPP_WARN(get_logger(), "warning: %s", ex.what());
            }  
        }

    private:
        std::shared_ptr<tf2_ros::Buffer> buffer_;
        std::shared_ptr<tf2_ros::TransformListener> listener_;
        rclcpp::TimerBase::SharedPtr timer_;
};

int main(int argc, char **argv)
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<TFListener>();
    rclcpp::spin(node);
    rclcpp::shutdown();
    return 0;
}
~~~



## 5.4 常用可视化哦工具rqt与RViz

### 5.4.1 GUI框架rqt

### 5.4.2 数据可视化工具RViz

 

## 5.5 数据记录工具ros2 bag



## 5.6 Git进阶



# 第六章 建模与仿真

## 6.1 机器人建模与仿真

### 6.1.1 移动机器人的结构介绍

### 6.1.2 常用机器人仿真平台



## 6.2 使用URDF创建机器人

### 6.2.1 帮机器人创建一个身体

### 6.2.2 在RViz中显示机器人

### 6.2.3 使用Xacro简化URDF

### 6.2.4 创建机器人及传感器部件

### 6.2.5 完善机器人执行部件

### 6.2.6 贴合地面，添加虚拟部件



## 6.3 给机器人添加物理属性

### 6.3.1 为机器人部件添加碰撞属性

### 6.3.2 为机器人部件添加质量与惯性



## 6.4 在 Gazebo 中完成机器人仿真

### 6.4.1 安装与使用 Gazebo 构建世界

### 6.4.2 在 Gazebo 中加载机器人模型

### 6.4.3 使用 Gazebo 标签扩展URDF

 ### 6.4.4 使用两轮差速插件控制机器人

### 6.4.5 激光雷达传感器仿真

### 6.4.6 惯性测量传感器仿真

### 6.4.7 深度相机传感器仿真



## 6.5 使用 ros2_control 驱动机器人

### 6.5.1 ros2_control介绍与安装

## 6.5.1 使用 Gazebo 接入 ros2_control

### 6.5.3 使用关节状态发布控制器

### 6.5.4 使用力控制器控制轮子

### 6.5.5 使用两轮差速控制器控制机器人



# 第七章 自主导航



