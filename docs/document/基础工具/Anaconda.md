# Anaconda 指令



### 1、管理conda自身

~~~python
#查看conda版本
conda --version

查看conda的环境配置
conda config --show

添加镜像源
conda config --add channels <urls>
删除镜像源
conda config --remove channels <urls>
设置搜索时显示通道地址（包的来源地址）
conda config --set show_channel_urls yes

恢复初始镜像源
conda config --remove-key channels

我自己常用的镜像源和添加bioconda
#设置清华镜像
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge/
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/bioconda/
#设置bioconda
conda config --add channels bioconda
conda config --add channels conda-forge

更新conda（将conda自身更新到最新版本）
conda uodate conda
更新Anaconda整体
conda update Anaconda
查询某个命令的帮助
conda create --help   (create那里是具体指令)
~~~



### 2、管理环境

~~~python
创建虚拟环境（默认装在C盘）
conda create -n env_name python=3.8
在指定路径创建虚拟环境（其中，C:/ProgramData/Anaconda3/envs/ 为放置环境的路径，py为新环境名称）
conda create --prefix=C:/ProgramData/Anaconda3/envs/py python=3.8（这个指令创建的环境没有名字，只有路径）
（删除时用这个指令conda remove -p D:\IDE\Path\envs\Medical --all）
创建虚拟环境时安装必要的包（大多数情况下不建议这样做）
conda create -n env_name numpy matplotlib python=3.8

查看有哪些虚拟环境（显示列表后，星号（*）的位置表示当前工作的环境）
conda env list
conda info -e
conda info --envs

激活虚拟环境
conda activate env_name

退出当前工作环境（以下这两种方式都是回到base环境）
conda activate
conda deactivate

删除虚拟环境
conda remove --name env_name --all	# 删除指定虚拟环境及其中所安装的包
conda remove --name env_name package_name	# 只删除虚拟环境中的某个或某些包

导出环境（方便恢复环境）
#获得环境中的所有配置
conda env export --name myenv > myenv.yml
#重新还原环境
conda env create -f  myenv.yml


修改创建虚拟环境的默认路径（不会影响已经创建的环境）
conda config --add envs_dirs D:\myenvs
conda config --add pkgs_dirs D:\myenvs\pkgs
也可以直接修改.condarc文件
~~~



### 3、包的管理

~~~python
查询当前环境中安装了哪些包
conda list
查询当前Anaconda repository中是否有想要的包
conda search package_name

查询是否有安装某个包（支持*通配查找）
conda list package_name
conda list package_name*

包的安装和更新

在当前虚拟环境中安装某个包
conda install package_name
安装某个包的特定版本
conda install numpy=0.20.3
更新某个包到最新版本
conda update numpy

卸载包（会将依赖于这个包的所有其它包也同时卸载）
conda uninstall package_name
如果不想删除依赖其当前要删除的包的其他包 
conda uninstall package_name --force

清理anaconda缓存
conda clean -p      # 删除没有用的包 --packages
conda clean -t      # 删除tar打包 --tarballs
conda clean -y -all # 删除所有的安装包及cache(索引缓存、锁定文件、未使用过的包和tar包)
~~~



### 4、Python版本的管理

除了在创建虚环境时可以指定python版本外，Anaconda基环境的python版本也可以根据需要进行更改。

~~~python
将版本变更到指定版本
conda install python=3.8
更新完成后可以用python --version查看变更是否符合预期

将python更新到最新版本
conda update python
~~~



### 5、conda install 和 pip install

> 区别

1. conda可以管理非python包，pip只能管理python包。
2. conda自己可以用来创建环境，pip不能，需要依赖virtualenv之类的。
3. conda安装的包是编译好的二进制文件，安装包文件过程中会自动安装依赖包；pip安装的包是wheel或源码，装过程中不会去支持python语言之外的依赖项。
4. conda安装的包会统一下载到一个目录文件中，当环境B需要下载的包，之前其他环境安装过，就只需要把之间下载的文件复制到环境B中，下载一次多次安装。pip是直接下载到对应环境中。
5. conda只能在conda管理的环境中使用，例如比如conda所创建的虚环境中使用。pip可以在任何环境中使用，在conda创建的环境 中使用pip命令，需要先安装pip（conda install pip ），然后可以 环境A 中使用pip 。conda 安装的包，pip可以卸载，但不能卸载依赖包，pip安装的包，只能用pip卸载。

​	比如说，在某个环境中安装一个包，会出现打印信息Using cached jupyter ...” 意思就是jupyter安装包已经（在base环境或者别的环境中）之前安装过了，在缓存中有安装包，所以就不会重新下载，而是直接利用了。

​	pip和conda在安装软件包时，在依赖关系方面的处理机制不同。pip在递归的串行循环中安装依赖项，不会确保同时满足所有软件包的依赖关系，如果按顺序较早安装的软件包相对于按顺序较晚安装的软件包具有不兼容的依赖项版本，则可能导致环境以微妙的方式被破坏掉；conda使用SAT（satisfiability）solver来验证是否满足环境中安装的所有软件包的所有要求，只要有关依赖项的软件包元数据正确，conda就会按预期产生可用的环境。



> 能否混用

1.  首先，不建议混用。混用容易导致库的依赖关系出现混乱，然后突然哪天环境可能就崩了，安装不了新的包，无法进行conda update之类的。就只能重新安装anaconda
2.  其次，由于conda的库确实不如pip的库丰富{很多包只在 pip 有：PYPI有15万可用包，而Anaconda repository中（使用conda命令安装）提供了1,500多个软件包，Anaconda cloud上（使用conda-forge或bioconda命令安装）的几千种其他软件包。}，所以有时候可能迫不得已要使用pip安装。切记，只有在conda install搞不定时才使用pip intall。 而且，最后使用虚拟环境进行环境隔离。



> 安装在哪里

1. conda install xxx：这种方式安装的库都会放在anaconda3/pkgs目录下，这样的好处就是，当在某个环境下已经下载好了某个库，再在另一个环境中还需要这个库时，就可以直接从pkgs目录下将该库复制至新环境而不用重复下载。
2. pip install xxx：分两种情况，一种情况就是当前conda环境的python是conda安装的，和系统的不一样，那么xxx会被安装到anaconda3/envs/current_env/lib/python3.x/site-packages文件夹中，如果当前conda环境用的是系统的python，那么xxx会通常会被安装到~/.local/lib/python3.x/site-packages文件夹中



> 如何判断conda中某个包是通过conda还是pip安装的

执行 `conda list` ，用pip安装的包显示的build项目为pypi



### 6、conda configuration

​	conda的配置文件为".condarc"，该文件在安装时不是缺省存在的。但是当你第一次运行conda config命令时它就被自动创建了。".condarc"配置文件遵循简单的YAML语法。

> .condarc文件在哪里

~~~ python
conda info
~~~

populated config files后面所显示的路径就是



> channel管理

~~~python
追加conda-forge channel:
conda config --add channels conda-forge

移除conda-forge channel:
conda config --remove channels conda-forge

查询当前配置中包含哪些channels
conda config --get channels
~~~

