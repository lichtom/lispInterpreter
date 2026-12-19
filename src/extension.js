// 可扩展模块
let a1, b1;
//↙点这里收起
{
    // 基于Nights/FurryR/zxq的可扩展积木
    /* eslint-disable no-underscore-dangle */
    /* eslint-disable func-names */
    /* eslint-disable max-classes-per-file */

    /**
     * Label options for different input types.
     * @type {{s: string, n: string, b: string}}
     */
    const INPUT_TYPES_OPTIONS_LABEL = {
        s: 'ADD_TEXT_PARAMETER',
        n: 'ADD_NUM_PARAMETER',
        b: 'ADD_BOOL_PARAMETER',
    };


    const leftArrow = 'data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyNi4zMzU2MSIgaGVpZ2h0PSI0Ni42NjgzOSIgdmlld0JveD0iMCwwLDI2LjMzNTYxLDQ2LjY2ODM5Ij48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjgzMjIsLTE1Ni42NjU4KSI+PGcgZGF0YS1wYXBlci1kYXRhPSJ7JnF1b3Q7aXNQYWludGluZ0xheWVyJnF1b3Q7OnRydWV9IiBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCI+PHBhdGggZD0iTTMyOC4wNDY4LDIwMi40NTcyNWwtMjAuMzM1NSwtMjAuMzM3Yy0wLjU2Mjg3LC0wLjU2MjY0IC0wLjg3OTExLC0xLjMyNTg5IC0wLjg3OTExLC0yLjEyMTc1YzAsLTAuNzk1ODYgMC4zMTYyNCwtMS41NTkxMSAwLjg3OTExLC0yLjEyMTc1bDIwLjMzNTUsLTIwLjMzMjVjMC44NTc5OCwtMC44NTc3MiAyLjE0ODExLC0xLjExNDI3IDMuMjY4OTYsLTAuNjUwMDNjMS4xMjA4NSwwLjQ2NDIzIDEuODUxNzgsMS41NTc4NSAxLjg1MjA0LDIuNzcxMDN2NDAuNjY5NWMtMC4wMDAyNiwxLjIxMzE5IC0wLjczMTE4LDIuMzA2OCAtMS44NTIwNCwyLjc3MTAzYy0xLjEyMDg1LDAuNDY0MjMgLTIuNDEwOTgsMC4yMDc2OSAtMy4yNjg5NiwtMC42NTAwM3oiLz48L2c+PC9nPjwvc3ZnPg==';

    const rightArrow = 'data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyNi4zMzU2MSIgaGVpZ2h0PSI0Ni42NjgzOSIgdmlld0JveD0iMCwwLDI2LjMzNTYxLDQ2LjY2ODM5Ij48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjgzMjE5LC0xNTYuNjY1ODEpIj48ZyBkYXRhLXBhcGVyLWRhdGE9InsmcXVvdDtpc1BhaW50aW5nTGF5ZXImcXVvdDs6dHJ1ZX0iIGZpbGw9IiNmZmZmZmYiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIj48cGF0aCBkPSJNMzExLjk1MzE5LDIwMi40NTU3NWMtMC44NTc5OCwwLjg1NzcyIC0yLjE0ODExLDEuMTE0MjYgLTMuMjY4OTYsMC42NTAwM2MtMS4xMjA4NiwtMC40NjQyMyAtMS44NTE3OCwtMS41NTc4NCAtMS44NTIwNCwtMi43NzEwM3YtNDAuNjY5NWMwLjAwMDI2LC0xLjIxMzE4IDAuNzMxMTksLTIuMzA2OCAxLjg1MjA0LC0yLjc3MTAzYzEuMTIwODUsLTAuNDY0MjQgMi40MTA5OCwtMC4yMDc2OSAzLjI2ODk2LDAuNjUwMDNsMjAuMzM1NSwyMC4zMzI1YzAuNTYyODcsMC41NjI2NCAwLjg3OTExLDEuMzI1ODkgMC44NzkxMSwyLjEyMTc1YzAsMC43OTU4NiAtMC4zMTYyNCwxLjU1OTExIC0wLjg3OTExLDIuMTIxNzVsLTIwLjMzNTUsMjAuMzM3eiIgZGF0YS1wYXBlci1kYXRhPSJ7JnF1b3Q7aW5kZXgmcXVvdDs6bnVsbH0iLz48L2c+PC9nPjwvc3ZnPg==';

    const minusButton =
        'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAw' +
        'MC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij48cGF0aCBkPS' +
        'JNMTggMTFoLTEyYy0xLjEwNCAwLTIgLjg5Ni0yIDJzLjg5NiAyIDIgMmgxMmMxLjEwNCAw' +
        'IDItLjg5NiAyLTJzLS44OTYtMi0yLTJ6IiBmaWxsPSJ3aGl0ZSIgLz48L3N2Zz4K';

    const plusButton =
        'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC' +
        '9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij48cGF0aCBkPSJNMT' +
        'ggMTBoLTR2LTRjMC0xLjEwNC0uODk2LTItMi0ycy0yIC44OTYtMiAybC4wNzEgNGgtNC4wNz' +
        'FjLTEuMTA0IDAtMiAuODk2LTIgMnMuODk2IDIgMiAybDQuMDcxLS4wNzEtLjA3MSA0LjA3AMW' +
        'MwIDEuMTA0Ljg5NiAyIDIgMnMyLS44OTYgMi0ydi00LjA3MWw0IC4wNzFjMS4xMDQgMCAyLS' +
        '44OTYgMi0ycy0uODk2LTItMi0yeiIgZmlsbD0id2hpdGUiIC8+PC9zdmc+Cg==';

    const defaultPlusSelectImage =
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTQiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCA1NCAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMC41IiB5PSIwLjUiIHdpZHRoPSI1MyIgaGVpZ2h0PSIzMSIgcng9IjE1LjUiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjIiLz4KPHBhdGggZD0iTTE3Ljk5OTggMTAuMTY0MVYyMS44MzA3TTEyLjE2NjUgMTUuOTk3NEgyMy44MzMyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMzkuNzYzOCAxOC44Mzg2QzM5LjMyNTQgMTkuMjE4MiAzOC42NzQ2IDE5LjIxODIgMzguMjM2MiAxOC44Mzg2TDM1LjMwMzMgMTYuMjk4NkMzNC40ODY4IDE1LjU5MTQgMzQuOTg2OSAxNC4yNSAzNi4wNjcxIDE0LjI1TDQxLjkzMjkgMTQuMjVDNDMuMDEzMSAxNC4yNSA0My41MTMyIDE1LjU5MTQgNDIuNjk2NyAxNi4yOTg2TDM5Ljc2MzggMTguODM4NloiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=';

    /**
     * A record of enabled dynamic argument blocks.
     * @type {Object}
     */
    const enabledDynamicArgBlocksInfo = {};
    const extInfo = {};

    let proxingBlocklyBlocks = false;

    /**
     * By FurryR
     * Hijacks the Function.prototype.apply method.
     * @param {Function} fn - The function to execute while the apply method is hijacked.
     * @returns {*} The result of the function execution.
     */
    function hijack(fn) {
        const _orig = Function.prototype.apply;
        // eslint-disable-next-line no-extend-native
        Function.prototype.apply = (thisArg) => thisArg;
        const result = fn();
        // eslint-disable-next-line no-extend-native
        Function.prototype.apply = _orig;
        return result;
    }

    /**
     * Retrieves the event listener from an event object.
     * @param {Event|Event[]} e - The event object or array of event objects.
     * @returns {Event} The event listener.
     */
    function getEventListener(e) {
        return e instanceof Array ? e[e.length - 1] : e;
    }

    /**
     * Retrieves ScratchBlocks from the runtime or window object.
     * @param {Runtime} runtime - The runtime object.
     * @returns {Object} The ScratchBlocks object.
     */
    function getScratchBlocks(runtime) {
        // In Gandi, ScratchBlocks can be accessed from the runtime.
        // In TW, ScratchBlocks can be directly accessed from the window.
        if (runtime.scratchBlocks) return runtime.scratchBlocks;
        if (typeof window !== 'undefined' && window.ScratchBlocks) return window.ScratchBlocks;
        // 守卫：事件监听器不存在/不是函数时直接返回 undefined，避免 hijack(undefined) 抛错导致整个扩展加载失败
        const listener = runtime._events && getEventListener(runtime._events.EXTENSION_ADDED);
        if (typeof listener !== 'function') return undefined;
        return hijack(listener)?.ScratchBlocks;
    }

    /**
     * Sets localization messages for Blockly.
     * @param {Blockly} Blockly - The Blockly object.
     */
    function setLocales(Blockly) {
        Object.assign(Blockly.ScratchMsgs.locales.en, {
            ADD_TEXT_PARAMETER: 'Add Text Parameter',
            ADD_NUM_PARAMETER: 'Add Num Parameter',
            ADD_BOOL_PARAMETER: 'Add Booln Parameter',
            DELETE_DYNAMIC_PARAMETER: 'Delete Dynamic Parameter',
        });

        Object.assign(Blockly.ScratchMsgs.locales['zh-cn'], {
            ADD_TEXT_PARAMETER: '添加文本参数',
            ADD_NUM_PARAMETER: '添加数字参数',
            ADD_BOOL_PARAMETER: '添加布尔值参数',
            DELETE_DYNAMIC_PARAMETER: '删除动态参数',
        });
    }

    /**
     * Translates a key using Blockly's translation messages.
     * @param {Blockly} Blockly - The Blockly object.
     * @param {string} key - The key to translate.
     * @returns {string} The translated string.
     */
    function translate(Blockly, key) {
        return Blockly.ScratchMsgs.translate(key);
    }

    /**
     * Creates custom buttons for Blockly blocks.
     * @param {Blockly} Blockly - The Blockly object.
     * @returns {Object} An object containing custom button classes.
     */
    function createButtons(Blockly, plusImage = rightArrow, minusImage = leftArrow) {
        let w = 25;
        let h = 47;
        let size = 0.35;
        if (plusImage === '+') {
            plusImage = plusButton;
            w = 18;
            h = 18;
            size = 0.7;
        }
        if (minusImage === '-') {
            minusImage = minusButton;
            w = 18;
            h = 18;
            size = 0.7;
        }
        class FieldButton extends Blockly.FieldImage {
            constructor(src, width = w * size, height = h * size) {
                super(src, width, height, undefined, false);
                this.initialized = false;
            }

            init() {
                super.init();

                if (!this.initialized) {
                    this.getSvgRoot().style.cursor = 'pointer';
                    Blockly.bindEventWithChecks_(this.getSvgRoot(), 'mousedown', this, (e) => {
                        // Prevent event bubbling, otherwise clicking the button will execute the block (clicking the button).
                        e.stopPropagation();
                    });
                    Blockly.bindEventWithChecks_(this.getSvgRoot(), 'mouseup', this, this.handleClick.bind(this));
                }
                this.initialized = true;
            }

            handleClick(e) {
                if (!this.sourceBlock_ || !this.sourceBlock_.workspace) return;
                if (this.sourceBlock_.workspace.isDragging()) return;
                if (this.sourceBlock_.isInFlyout) return;
                this.onClick(e);
            }

            onClick() {
                // Implemented by subclass
            }
        }
        // (+ ▽) Optional button for adding new types
        class PlusSelectButton extends FieldButton {
            constructor() {
                super(defaultPlusSelectImage, 54, 32);
            }

            onClick(e) {
                const menuOptions = this.sourceBlock_.dynamicArgOptionalTypes_.map((i) => ({
                    text: translate(Blockly, INPUT_TYPES_OPTIONS_LABEL[i]),
                    enabled: true,
                    callback: () => {
                        this.sourceBlock_.addDynamicArg(i);
                    },
                }));
                Blockly.ContextMenu.show(e, menuOptions, false);
            }
        }
        // + button
        class PlusButton extends FieldButton {
            constructor() {
                super(plusImage);
            }

            onClick() {
                this.sourceBlock_.addDynamicArg(this.sourceBlock_.dynamicArgOptionalTypes_[0]);
            }
        }
        // - button
        class MinusButton extends FieldButton {
            constructor() {
                super(minusImage);
            }

            onClick() {
                const { dynamicArgumentIds_ } = this.sourceBlock_;
                this.sourceBlock_.removeDynamicArg(dynamicArgumentIds_[dynamicArgumentIds_.length - 1]);
            }
        }
        return {
            PlusSelectButton,
            PlusButton,
            MinusButton,
        };
    }

    /**
     * Proxies the Blockly Blocks object to enable dynamic argument blocks.
     * @param {Runtime} runtime - The runtime object.
     */
    function proxyBlocklyBlocksObject(runtime) {
        if (proxingBlocklyBlocks) return;
        proxingBlocklyBlocks = true;
        const Blockly = getScratchBlocks(runtime);
        if (!Blockly) return;
        setLocales(Blockly);
        Blockly.Blocks = new Proxy(Blockly.Blocks, {
            set(target, opcode, blockDefinition) {
                if (Object.prototype.hasOwnProperty.call(enabledDynamicArgBlocksInfo, opcode)) {
                    initExpandableBlock(runtime, blockDefinition, enabledDynamicArgBlocksInfo[opcode]);
                }
                return Reflect.set(target, opcode, blockDefinition);
            },
        });
    }

    /**
     * Initializes an expandable block with dynamic arguments.
     * @param {Runtime} runtime - The runtime object.
     * @param {Object} blockDefinition - The block definition.
     * @param {string[]} dynamicArgInfo - The dynamic argument types.
     */
    function initExpandableBlock(runtime, blockDefinition, dynamicArgInfo) {
        const { PlusSelectButton, PlusButton, MinusButton } = dynamicArgInfo.extInfo;
        const Blockly = getScratchBlocks(runtime);

        /**
         * Get value of function/array or the value itself.
         * @param {*} value - value/function/array
         * @param {*} i - The index to pass to the function/array
         * @param {*} defaultValue - (optional) The default value. (if value is undefined)
         * @param {*} valueWhenOutOfRange - (optional) The value when the index is out of range.
         * @returns {*} The result.
         */
        function getValue(value, i, defaultValue, valueWhenOutOfRange) {
            if (value === undefined) return defaultValue;
            if (Array.isArray(value)) {
                if (i < value.length) return value[i];
                if (valueWhenOutOfRange !== undefined) return valueWhenOutOfRange;
                return value[value.length - 1];
            }
            return typeof value === 'function' ? value(i) : value;
        }

        /**
         * 第 i 次（从0开始）点击 + 按钮增加的参数数量，默认 1。越界时返回 0
         * @param {number} i
         * @returns
         */
        function getParamsIncPerClick(i) {
            return getValue(this.dynamicArgInfo_.paramsIncrement, i, 1, 0);
        }

        /**
         * 根据参数数量，计算点了几次 + 按钮的次数
         * @param {number} num 参数数量
         */
        function getAddClickCount(num) {
            let sum = 0;
            let i = 0;
            while (sum < num) {
                const inc = getParamsIncPerClick.call(this, i);
                if (inc === 0) throw new Error(`Unreachable param num`); // 无法到达的参数数量
                sum += inc;
                i++;
            }
            return i;
        }

        /**
         * 计算某个编号的参数所属组的索引数组
         * @param {number} num 参数编号
         * @returns {Array<number>}
         */
        function getParamsGroupindexes(num) {
            let sum = 0;
            let i = 0;
            let inc = 0;
            while (sum < num) {
                inc = getParamsIncPerClick.call(this, i);
                if (inc === 0) throw new Error(`Unreachable param num`); // 无法到达的参数数量
                sum += inc;
                i++;
            }
            sum -= inc;
            return Array.from({ length: inc }, (_, j) => sum + j + 1);
        }

        /**
         * 计算下一次点击 + 按钮增加的参数数量
         * 如果设置了 maxArgs 且已达到上限，返回 0
         * @returns
         */
        function getNextParamInc() {
            const maxArgs = this.dynamicArgInfo_.maxArgs;
            if (maxArgs !== undefined && this.dynamicArgumentTypes_.length >= maxArgs) return 0;
            return getParamsIncPerClick.call(this, getAddClickCount.call(this, this.dynamicArgumentTypes_.length));
        }

        const moveButtonToTheRightPlace = function () {
            const maxArgs = this.dynamicArgInfo_.maxArgs;
            const showPlus = getNextParamInc.call(this) > 0 && (maxArgs === undefined || this.dynamicArgumentTypes_.length < maxArgs);
            if (showPlus) {
                this.getInput('PLUS').setVisible(true);
                // + 按钮不存在，创建
                // if (!this.getInput('PLUS')) this.appendDummyInput('PLUS').appendField(new PlusButton());
                // 调整 + 按钮位置
                const { afterArg } = this.dynamicArgInfo_;
                if (afterArg) {
                    this.moveInputBefore('PLUS', afterArg);
                    this.moveInputBefore(afterArg, 'PLUS');
                } else {
                    this.moveInputBefore('PLUS', null);
                }
            } else {
                // 删除 + 按钮
                this.getInput('PLUS').setVisible(false);
                // this.removeInput('PLUS', true);
            }
            if (this.getInput('ENDTEXT')) this.moveInputBefore('ENDTEXT', 'PLUS');
            const cnt = this.dynamicArgumentTypes_.length;
            if (cnt === 0) {
                // 删除 - 按钮
                this.removeInput('MINUS');
            } else {
                if (!this.getInput('MINUS')) this.appendDummyInput('MINUS').appendField(new MinusButton());
                // 调整 - 按钮位置
                this.moveInputBefore('MINUS', 'PLUS');
            }
        };

        const orgInit = blockDefinition.init;
        blockDefinition.init = function () {
            orgInit.call(this);

            this.dynamicArgumentIds_ = [];
            this.dynamicArgumentTypes_ = [];
            this.dynamicArgInfo_ = dynamicArgInfo;
            this.dynamicArgOptionalTypes_ = dynamicArgInfo.dynamicArgTypes;
            this.plusButton_ = dynamicArgInfo.dynamicArgTypes.length > 1 ? new PlusSelectButton() : new PlusButton();
            this.minusButton_ = new MinusButton();

            const { afterArg, endText } = dynamicArgInfo;
            if (!this.getInput) return; // 避免协作报错，奇怪的bug
            updatePreText(this, 0);
            const endTxt = getValue(endText, 0, '');
            if (endTxt !== '') this.appendDummyInput('ENDTEXT').appendField(endTxt, 'ENDTEXT');
            this.appendDummyInput('PLUS').appendField(this.plusButton_);
            // 将 + 按钮移到 afterArg 后面
            if (afterArg) {
                const plusInput = this.getInput('PLUS');
                const endTxtInput = this.getInput('ENDTEXT');
                const afterArgInput = this.getInput(afterArg);
                const plusIndex = this.inputList.indexOf(plusInput);
                const endTxtIndex = this.inputList.indexOf(endTxtInput);
                const afterArgIndex = this.inputList.indexOf(afterArgInput);
                if (plusIndex > -1 && afterArgIndex > -1) {
                    // 删除 PLUS 输入
                    this.inputList.splice(plusIndex, 1);
                    // 插入 PLUS 输入到 afterArg 后面
                    this.inputList.splice(afterArgIndex + 1, 0, plusInput);
                    if (endTxtIndex > -1) {
                        this.inputList.splice(endTxtIndex, 1);
                        this.inputList.splice(afterArgIndex + 1, 0, endTxtInput);
                    }
                }
            }
        };

        // Supports deleting specified parameters with right-click
        blockDefinition.customContextMenu = function (contextMenu) {
            this.dynamicArgOptionalTypes_.forEach((i) =>
                contextMenu.push({
                    text: translate(Blockly, INPUT_TYPES_OPTIONS_LABEL[i]),
                    enabled: true,
                    callback: () => {
                        this.addDynamicArg(i);
                    },
                })
            );

            // 右键删除有bug，暂时不使用
            // 是否允许右键删除
            // const allowDelete = this.dynamicArgInfo_.allowDeleteByRightClickMenu ?? true; // 默认 true
            // if (allowDelete) {
            //   const len = this.dynamicArgumentIds_.length;
            //   let sum = 0;
            //   let i = 0;
            //   let inc = 0;
            //   const args = [];
            //   while (sum < len) {
            //     inc = getParamsIncPerClick.call(this, i);
            //     sum += inc;
            //     if (sum <= len) args.push(this.dynamicArgumentIds_[sum - 1]);
            //     i++;
            //   }

            //   args.forEach((id, idx) => {
            //     const element = document.createElement('div');
            //     element.innerText = `${Blockly.ScratchMsgs.translate('DELETE_DYNAMIC_PARAMETER')} ${idx + 1}`;

            //     const matches = id.match(/^([^\d]+)(\d+)$/);
            //     const name = matches[1];
            //     const i = Number(matches[2]);
            //     const ids = getParamsGroupindexes.call(this, i).map((it) => `${name}${it}`);
            //     const elems = [];
            //     this.inputList
            //       .filter((it) => ids.includes(it.name))
            //       .forEach((input) => {
            //         const pathElement = input.connection.targetConnection
            //           ? input.connection.targetConnection.sourceBlock_.svgPath_
            //           : input.outlinePath;
            //         element.addEventListener('mouseenter', () => {
            //           const replacementGlowFilterId =
            //             this.workspace.options.replacementGlowFilterId || 'blocklyReplacementGlowFilter';
            //           pathElement.setAttribute('filter', `url(#${replacementGlowFilterId})`);
            //         });
            //         element.addEventListener('mouseleave', () => {
            //           pathElement.removeAttribute('filter');
            //         });
            //         elems.push(pathElement);
            //       });
            //     contextMenu.push({
            //       text: element,
            //       enabled: true,
            //       callback: () => {
            //         elems.forEach((it) => it.removeAttribute('filter'));
            //         this.removeDynamicArg(id);
            //       },
            //     });
            //   });
            // }
        };

        blockDefinition.attachShadow_ = function (input, argumentType, defaultValue = '') {
            if (argumentType === 'n' || argumentType === 's') {
                const blockType = argumentType === 'n' ? 'math_number' : 'text';
                Blockly.Events.disable();
                const newBlock = this.workspace.newBlock(blockType);
                try {
                    if (argumentType === 'n') {
                        newBlock.setFieldValue(defaultValue, 'NUM');
                    } else {
                        newBlock.setFieldValue(defaultValue, 'TEXT');
                    }
                    newBlock.setShadow(true);
                    if (!this.isInsertionMarker()) {
                        newBlock.initSvg();
                        newBlock.render(false);
                    }
                } finally {
                    Blockly.Events.enable();
                }
                if (Blockly.Events.isEnabled()) {
                    Blockly.Events.fire(new Blockly.Events.BlockCreate(newBlock));
                }
                newBlock.outputConnection.connect(input.connection);
            }
        };

        blockDefinition.mutationToDom = function () {
            const container = document.createElement('mutation');
            container.setAttribute('dynamicargids', JSON.stringify(this.dynamicArgumentIds_));
            container.setAttribute('dynamicargtypes', JSON.stringify(this.dynamicArgumentTypes_));
            return container;
        };

        blockDefinition.domToMutation = function (xmlElement) {
            this.dynamicArgumentIds_ = JSON.parse(xmlElement.getAttribute('dynamicargids')) || [];
            this.dynamicArgumentTypes_ = JSON.parse(xmlElement.getAttribute('dynamicargtypes')) || [];
            this.updateDisplay_();
        };

        blockDefinition.addDynamicArg = function (type) {
            const oldMutationDom = this.mutationToDom();
            const oldMutation = oldMutationDom && Blockly.Xml.domToText(oldMutationDom);

            Blockly.Events.setGroup(true);

            let index = 0;
            const lastArgName = this.dynamicArgumentIds_.slice(-1)[0];
            if (lastArgName) {
                // 获取最后一个参数的索引
                [index] = lastArgName.match(/\d+/g);
            }
            index = Number(index);

            // 计算本次点击增加的参数数量
            let cnt = getNextParamInc.call(this);
            // 如果有 maxArgs 限制，截断不超过上限
            const maxArgs = this.dynamicArgInfo_.maxArgs;
            if (maxArgs !== undefined && this.dynamicArgumentTypes_.length + cnt > maxArgs) {
                cnt = maxArgs - this.dynamicArgumentTypes_.length;
            }
            for (let i = 0; i < cnt; i++) {
                this.dynamicArgumentIds_.push(`DYNAMIC_ARGS${index + i + 1}`);
                this.dynamicArgumentTypes_.push(type);
            }
            this.updateDisplay_();

            const newMutationDom = this.mutationToDom();
            const newMutation = newMutationDom && Blockly.Xml.domToText(newMutationDom);
            if (oldMutation !== newMutation) {
                Blockly.Events.fire(new Blockly.Events.BlockChange(this, 'mutation', null, oldMutation, newMutation));
            }

            Blockly.Events.setGroup(false);
        };

        /**
         * 根据id删除动态积木（同时成组删除关联的其他参数）
         * @param {string} id 参数id
         */
        blockDefinition.removeDynamicArg = function (id) {
            Blockly.Events.setGroup(true);

            const oldMutationDom = this.mutationToDom();
            const oldMutation = oldMutationDom && Blockly.Xml.domToText(oldMutationDom);

            const matches = id.match(/^([^\d]+)(\d+)$/);
            const name = matches[1];
            // 当前动态参数序号
            const i = Number(matches[2]);
            // 查找要移除的参数的索引数组
            const paramsToRemove = getParamsGroupindexes.call(this, i);
            // 移除参数组的每个参数
            paramsToRemove.forEach((it) => {
                const curId = `${name}${it}`;
                const idx = this.dynamicArgumentIds_.indexOf(curId);
                this.dynamicArgumentIds_.splice(idx, 1);
                this.dynamicArgumentTypes_.splice(idx, 1);
                this.removeInput(curId);
            });

            // 更新显示
            this.updateDisplay_();

            const newMutationDom = this.mutationToDom();
            const newMutation = newMutationDom && Blockly.Xml.domToText(newMutationDom);
            if (oldMutation !== newMutation) {
                Blockly.Events.fire(new Blockly.Events.BlockChange(this, 'mutation', null, oldMutation, newMutation));
                setTimeout(() => {
                    const target = runtime.getEditingTarget();
                    const block = target.blocks._blocks[this.id];
                    Object.keys(block.inputs).forEach((name) => {
                        // 对于每个被删除的动态参数
                        if (/^DYNAMIC_ARGS\d+$/.test(name) && !this.dynamicArgumentIds_.includes(name)) {
                            target.blocks.deleteBlock(block.inputs[name].shadow, {
                                source: 'default',
                                targetId: target.id,
                            });
                            delete block.inputs[name];
                            if (runtime.emitTargetBlocksChanged) {
                                runtime.emitTargetBlocksChanged(target.id, ['deleteInput', { id: block.id, inputName: name }]);
                            }
                        }
                    });
                }, 0);
            }

            Blockly.Events.setGroup(false);
        };

        blockDefinition.updateDisplay_ = function () {
            const wasRendered = this.rendered;
            this.rendered = false;

            const connectionMap = this.disconnectDynamicArgBlocks_();
            this.removeAllDynamicArgInputs_();

            this.createAllDynamicArgInputs_(connectionMap);
            this.deleteShadows_(connectionMap);

            this.rendered = wasRendered;
            if (wasRendered && !this.isInsertionMarker()) {
                this.initSvg();
                this.render();
            }
        };

        blockDefinition.disconnectDynamicArgBlocks_ = function () {
            // Remove old stuff
            const connectionMap = {};
            for (let i = 0; this.inputList[i]; i++) {
                const input = this.inputList[i];
                if (input.connection && /^DYNAMIC_ARGS\d+$/.test(input.name)) {
                    const target = input.connection.targetBlock();
                    const saveInfo = {
                        shadow: input.connection.getShadowDom(),
                        block: target,
                    };
                    connectionMap[input.name] = saveInfo;

                    // Remove the shadow DOM, then disconnect the block.  Otherwise a shadow
                    // block will respawn instantly, and we'd have to remove it when we remove
                    // the input.
                    input.connection.setShadowDom(null);
                    if (target) {
                        input.connection.disconnect();
                    }
                }
            }
            return connectionMap;
        };

        blockDefinition.removeAllDynamicArgInputs_ = function () {
            // Delete inputs directly instead of with block.removeInput to avoid splicing
            // out of the input list at every index.
            const inputList = [];
            for (let i = 0; this.inputList[i]; i++) {
                const input = this.inputList[i];
                if (/^DYNAMIC_ARGS\d+$/.test(input.name)) {
                    input.dispose();
                } else {
                    inputList.push(input);
                }
            }
            this.inputList = inputList;
        };

        function updatePreText(block, num) {
            const { preText, afterArg } = block.dynamicArgInfo_;
            if (preText) {
                // 动态参数前的文本修改为 preText
                // console.log(this.inputList);
                const txt = getValue(preText, num, '');
                const input = afterArg
                    ? block.inputList.find((i) => i.name === afterArg) // 改afterArg前面的文本
                    : block.inputList.findLast((it) => it.name !== 'PLUS' && it.name !== 'MINUS' && it.name !== 'ENDTEXT'); // 改第一个参数前的文本

                // 查找afterArg对应的参数前面的文本（Blockly.FieldLabel）
                input.fieldRow.findLast((it) => it instanceof Blockly.FieldLabel)?.setText(txt);
            }
        }

        blockDefinition.createAllDynamicArgInputs_ = function (connectionMap) {
            // Create arguments and labels as appropriate.
            const num = this.dynamicArgumentTypes_.length;
            const { endText, joinCh, afterArg } = this.dynamicArgInfo_;
            updatePreText(this, num);
            for (let i = 0; i < num; i++) {
                const argumentType = this.dynamicArgumentTypes_[i];
                if (!(argumentType === 'n' || argumentType === 'b' || argumentType === 's')) {
                    throw new Error(`Found an dynamic argument with an invalid type: ${argumentType}`);
                }

                const id = this.dynamicArgumentIds_[i];
                const input = this.appendValueInput(id);
                // 增加参数间的分隔符
                // Add a separator character before the argument, eg. ","
                if (joinCh && (i !== 0 || afterArg)) {
                    input.appendField(getValue(joinCh, i, ''));
                }
                if (argumentType === 'b') {
                    input.setCheck('Boolean');
                }
                this.populateArgument_(argumentType, connectionMap, id, input, i);
            }
            // 动态参数后的文本
            const txt = getValue(endText, num, '');
            if (txt === '') {
                this.removeInput('ENDTEXT', true); // 删除ENDTEXT输入
            } else {
                // console.log(endTxtInput.fieldRow);
                const field = this.getField('ENDTEXT');
                if (field) field.setValue(txt);
                else this.appendDummyInput('ENDTEXT').appendField(txt, 'ENDTEXT');
            }
            // Move the + and - buttons to the far right.
            moveButtonToTheRightPlace.call(this);
            // 将动态参数移到某个特定参数之后
            if (afterArg) {
                const cnt = this.dynamicArgumentTypes_.length;
                for (let i = cnt - 1; i >= 0; i--) {
                    const id = this.dynamicArgumentIds_[i];
                    this.moveInputBefore(id, afterArg);
                    this.moveInputBefore(afterArg, id);
                }
            }
        };

        blockDefinition.populateArgument_ = function (type, connectionMap, id, input, i) {
            let oldBlock = null;
            let oldShadow = null;
            if (connectionMap && id in connectionMap) {
                const saveInfo = connectionMap[id];
                oldBlock = saveInfo.block;
                oldShadow = saveInfo.shadow;
            }

            const getDefaultValue = (id, i) => {
                const { defaultValues } = this.dynamicArgInfo_;
                const type = typeof defaultValues;
                if (type === 'function') return defaultValues(i, id);
                if (Array.isArray(defaultValues)) {
                    const len = defaultValues.length;
                    if (i < len - 1) return defaultValues[i];
                    if (i === len - 1) return defaultValues[len - 1];
                    return `${defaultValues[len - 1]}${i - len + 2}`;
                }
                return defaultValues;
            };

            if (connectionMap && oldBlock) {
                // Reattach the old block and shadow DOM.
                connectionMap[input.name] = null;
                oldBlock.outputConnection.connect(input.connection);
                if (type !== 'b') {
                    const shadowDom = oldShadow || this.buildShadowDom_(type);
                    input.connection.setShadowDom(shadowDom);
                }
            } else {
                this.attachShadow_(input, type, getDefaultValue(id, i));
            }
        };

        blockDefinition.deleteShadows_ = Blockly.ScratchBlocks.ProcedureUtils.deleteShadows_;

        blockDefinition.buildShadowDom_ = Blockly.ScratchBlocks.ProcedureUtils.buildShadowDom_;
    }

    const patchSymbol = Symbol('patch');


    /**
     * Initializes expandable blocks for a given extension.
     * @param {Object} extension - The extension object.
     * @param {string} plusImage - The image data for the plus button.
     * @param {string} minusImage - The image data for the minus button.
     */
    function initExpandableBlocks(extension, plusImage = rightArrow, minusImage = leftArrow) {
        // 创建按钮
        const runtime = extension.runtime || extension._runtime;

        // 这一句是为了防止测试时重新加载扩展，可以删掉
        // if (runtime.__EXPANDABLE_REG) return;
        // runtime.__EXPANDABLE_REG = true;


        const Blockly = getScratchBlocks(runtime);
        if (!Blockly) return
        const { PlusSelectButton, PlusButton, MinusButton } = createButtons(Blockly, plusImage, minusImage);
        proxyBlocklyBlocksObject(runtime);

        if (extension[patchSymbol]) return;
        extension[patchSymbol] = true;
        const origGetInfo = extension.getInfo;
        // patch getInfo，每次调用时同时刷新最新的可扩展参数信息
        extension.getInfo = function () {
            const info = origGetInfo.call(this);
            const { id, blocks: blocksInfo } = info;
            // 注册扩展信息
            extInfo[id] = { id, PlusSelectButton, PlusButton, MinusButton };
            blocksInfo.forEach((i) => {
                // 如果积木定义了可扩展参数
                const { dynamicArgsInfo } = i;
                if (dynamicArgsInfo) {
                    dynamicArgsInfo.dynamicArgTypes = dynamicArgsInfo.dynamicArgTypes || ['s'];
                    dynamicArgsInfo.extInfo = extInfo[id];
                    enabledDynamicArgBlocksInfo[`${id}_${i.opcode}`] = dynamicArgsInfo;
                }
            });
            return info;
        };
    }

    /**
     * get values of dynamic args from args
     * @param {object} args - arguments objects
     * @returns {Array} values of dynamic args
     */
    function getDynamicArgs(args) {
        // 依赖 Object.keys 确定自定义参数顺序可能有bug
        // return Object.keys(args)
        //   .filter((key) => key.startsWith('DYNAMIC_ARGS'))
        //   .map((key) => args[key]);
        // 尝试通过按序号顺序读取
        const res = [];
        for (let i = 1; ; i++) {
            const v = args['DYNAMIC_ARGS' + i]
            if (v === undefined) return res;
            res.push(v);
        }
    }

    a1 = initExpandableBlocks;
    b1 = getDynamicArgs;
    // export { getDynamicArgs, initExpandableBlocks };
}
const initExpandableBlocks = a1;
const getDynamicArgs = b1;




// ============================================================================
// 第一部分：ALB 解释器核心（嵌入）
// ============================================================================
let a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z;
{
const NIL = { k: 'nil' };
const vNum = (n) => ({ k: 'num', n: typeof n === 'number' ? n : Number(n) });
const vStr = (s, sym = false) => ({ k: 'str', s: String(s), sym: !!sym });
const vSym = (s) => ({ k: 'str', s: String(s), sym: true });
const vList = (arr) => ({ k: 'list', list: arr ? arr.slice() : [] });
const vMap = (m) => ({ k: 'map', map: m instanceof Map ? m : new Map(Object.entries(m || {})) });
const vVector = (arr) => ({ k: 'vector', vec: arr ? arr.slice() : [] });
const vStruct = (type, fields) => ({ k: 'struct', stype: type, fields: fields instanceof Map ? fields : new Map(Object.entries(fields || {})) });
const vFn = (fn) => ({ k: 'fn', fn });
const isAlbVal = (x) => !!x && typeof x === 'object' && typeof x.k === 'string';
function truthy(v) {
  if (!v) return false;
  switch (v.k) {
    case 'num': return v.n !== 0;
    case 'str': return v.s.length > 0;
    case 'nil': return false;
    case 'map': return v.map.size > 0;
    case 'vector': return v.vec.length > 0;
    default: return true;
  }
}
function valStr(v) {
  if (!v) return 'nil';
  switch (v.k) {
    case 'num': return String(v.n);
    case 'str': return v.s;
    case 'nil': return 'nil';
    case 'list': return '(' + v.list.map(valStr).join(' ') + ')';
    case 'fn': return '<fn:' + (v.fn.name || 'anon') + '>';
    case 'map': { const parts = []; for (const [key, val] of v.map) parts.push(key + ': ' + valStr(val)); return '{' + parts.join(', ') + '}'; }
    case 'struct': { const parts = []; for (const [key, val] of v.fields) parts.push(key + ':' + valStr(val)); return '<' + v.stype + '{' + parts.join(', ') + '}>'; }
    case 'vector': return '#[' + v.vec.map(valStr).join(' ') + ']';
  }
  return '?';
}
// 将未求值表达式序列化为代码文本（字符串带引号，其余同 valStr），供 lazyArgs 函数传参
function codeText(v) { if (!v) return 'nil'; if (v.k === 'str') return v.sym ? v.s : JSON.stringify(v.s); if (v.k === 'list') return '(' + v.list.map(codeText).join(' ') + ')'; if (v.k === 'vector') return '#[' + v.vec.map(codeText).join(' ') + ']'; return valStr(v); }
class ALBError extends Error {
  constructor(type, message, data) { super(message || ''); this.name = 'ALBError'; this.type = type || 'Error'; this.albMessage = message || ''; this.data = data === undefined ? NIL : data; }
  toVal() { return vMap(new Map([['type', vStr(this.type)], ['message', vStr(this.albMessage)], ['data', this.data || NIL]])); }
  toString() { return this.type + ': ' + this.albMessage; }
}
class BreakSignal {}
const BREAK = new BreakSignal();
class Env {
  constructor(parent) { this.vars = new Map(); this.consts = new Set(); this.macros = new Map(); this.exports = new Set(); this.parent = parent || null; this.dialect = parent ? parent.dialect : ''; }
  get(name) { if (this.vars.has(name)) return this.vars.get(name); if (this.parent) return this.parent.get(name); throw new ALBError('NameError', 'Undefined: ' + name); }
  set(name, val) { if (this.vars.has(name)) { if (this.consts.has(name)) throw new ALBError('ConstError', 'Cannot modify const: ' + name); this.vars.set(name, val); return; } if (this.parent) { this.parent.set(name, val); return; } this.vars.set(name, val); }
  setLocal(name, val) { this.vars.set(name, val); }
  setConst(name, val) { this.vars.set(name, val); this.consts.add(name); }
  unsetConst(name) { this.consts.delete(name); }
  has(name) { if (this.vars.has(name)) return true; return this.parent ? this.parent.has(name) : false; }
  getMacro(name) { if (this.macros.has(name)) return this.macros.get(name); return this.parent ? this.parent.getMacro(name) : null; }
}
const NUM_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const HEX_RE = /^[+-]?0[xX][0-9a-fA-F]+$/;
const INF_RE = /^([+-]?)(inf|infinity|nan)$/i;
function tryNumber(tok) { if (NUM_RE.test(tok)) return Number(tok); if (HEX_RE.test(tok)) return Number(tok); const m = INF_RE.exec(tok); if (m) { if (/nan/i.test(m[2])) return NaN; return m[1] === '-' ? -Infinity : Infinity; } return null; }
const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f' || c === '\v';
class Parser {
  constructor(src) { this.src = String(src); this.pos = 0; this.ln = 1; }
  pk() { return this.pos < this.src.length ? this.src[this.pos] : '\0'; }
  nx() { return this.pos < this.src.length ? this.src[this.pos++] : '\0'; }
  eof() { return this.pos >= this.src.length; }
  ws() { while (this.pos < this.src.length) { const c = this.src[this.pos]; if (c === ';') { while (this.pos < this.src.length && this.src[this.pos] !== '\n') this.pos++; } else if (isSpace(c)) { if (c === '\n') this.ln++; this.pos++; } else break; } }
  parse() {
    this.ws(); if (this.eof()) return NIL; const c = this.pk();
    if (c === '(') { this.nx(); this.ws(); const arr = []; while (!this.eof() && this.pk() !== ')') { if (this.pk() === '\0') break; arr.push(this.parse()); this.ws(); } if (this.pk() === ')') this.nx(); return vList(arr); }
    if (c === '"') { this.nx(); let s = ''; while (!this.eof() && this.pk() !== '"') { if (this.pk() === '\\') { this.nx(); const e = this.nx(); s += e === 'n' ? '\n' : e === 't' ? '\t' : e === 'r' ? '\r' : e === '\\' ? '\\' : e === '"' ? '"' : e; } else { if (this.pk() === '\n') this.ln++; s += this.nx(); } } if (this.pk() === '"') this.nx(); return vStr(s); }
    if (c === '`') { this.nx(); const after = this.pos; while (!this.eof() && (this.pk() === ' ' || this.pk() === '\t')) this.nx(); if (this.pk() === '(') { this.pos = after; while (!this.eof() && (this.pk() === ' ' || this.pk() === '\t')) this.nx(); const inner = this.parse(); return vList([vSym('quasiquote'), inner]); } this.pos = after; let s = ''; const parts = []; let hasInterp = false; while (!this.eof() && this.pk() !== '`') { if (this.pk() === '$' && this.pos + 1 < this.src.length && this.src[this.pos + 1] === '{') { hasInterp = true; if (s) { parts.push(vStr(s)); s = ''; } this.nx(); this.nx(); let exprStr = ''; let depth = 1; while (!this.eof() && depth > 0) { if (this.pk() === '{') depth++; else if (this.pk() === '}') { depth--; if (depth === 0) { this.nx(); break; } } exprStr += this.nx(); } parts.push(new Parser(exprStr).parse()); } else { if (this.pk() === '\n') this.ln++; s += this.nx(); } } if (this.pk() === '`') this.nx(); if (!hasInterp) return vStr(s); if (s) parts.push(vStr(s)); return vList([vSym('str'), ...parts]); }
    if (c === '<' && this.pos + 1 < this.src.length && this.src[this.pos + 1] === '<') { this.nx(); this.nx(); let delim = ''; while (!this.eof() && !isSpace(this.pk())) delim += this.nx(); if (this.pk() === '\r') this.nx(); if (this.pk() === '\n') { this.ln++; this.nx(); } let content = ''; while (!this.eof()) { let line = ''; while (!this.eof() && this.pk() !== '\n') line += this.nx(); if (this.pk() === '\n') { this.ln++; this.nx(); } if (line.replace(/\s+$/, '') === delim) break; if (content) content += '\n'; content += line; } return vStr(content); }
    if (c === '#' && this.pos + 1 < this.src.length && this.src[this.pos + 1] === "'") { this.nx(); this.nx(); return vList([vSym('function'), this.parse()]); }
    if (c === "'") { this.nx(); return vList([vSym('quote'), this.parse()]); }
    if (c === ',') { this.nx(); if (this.pk() === '@') { this.nx(); return vList([vSym('unquote-splicing'), this.parse()]); } return vList([vSym('unquote'), this.parse()]); }
    let tok = ''; while (!this.eof() && !isSpace(this.pk()) && this.pk() !== '(' && this.pk() !== ')' && this.pk() !== '\r' && this.pk() !== ',') { tok += this.nx(); } if (!tok) return NIL; const num = tryNumber(tok); if (num !== null && !Number.isNaN(num)) return vNum(num); if (num !== null && Number.isNaN(num)) return vNum(NaN); return vSym(tok);
  }
  parseAll() { const exprs = []; for (;;) { this.ws(); if (this.eof()) break; const before = this.pos; exprs.push(this.parse()); if (this.pos === before) break; } return exprs; }
}
function makeFunc(opts) { return Object.assign({ name: '', native: null, params: [], body: [], closure: null, isNative: false, isMacro: false, doc: '', caps: [], kwParams: [], rest: '', macroBody: null, isStructCtor: false, structFields: [], lazyArgs: false }, opts || {}); }
function extractDoc(f, env) { if (f.body.length >= 2 && f.body[0].k === 'str' && !f.body[0].sym && f.body[1].k === 'list' && !env.has(f.body[0].s)) { f.doc = f.body[0].s; f.body.shift(); } }
function isSelfCall(expr, name) { if (!name) return null; if (expr && expr.k === 'list' && expr.list.length && expr.list[0].k === 'str' && expr.list[0].sym && expr.list[0].s === name) return expr; return null; }
function patMatch(val, pat, env) {
  if (!pat) return !val || val.k === 'nil';
  if (pat.k === 'str') { if (pat.sym) return true; return !!val && val.k === 'str' && !val.sym && val.s === pat.s; }
  if (pat.k === 'num') return !!val && val.k === 'num' && val.n === pat.n;
  if (pat.k === 'list') {
    const pl = pat.list; if (!val || val.k !== 'list') { if (val && val.k === 'struct' && pl.length && pl[0].k === 'str' && pl[0].sym) { let st = null; try { st = env.get(pl[0].s); } catch (e) { st = null; } if (st && st.k === 'fn' && st.fn && st.fn.isStructCtor) { if (val.stype !== pl[0].s) return false; const names = st.fn.structFields; if (names.length !== pl.length - 1) return false; for (let i = 0; i < names.length; i++) { if (!val.fields.has(names[i])) return false; if (!patMatch(val.fields.get(names[i]), pl[i + 1], env)) return false; } return true; } } return false; }
    const vl = val.list; let pstart = 0; if (pl.length && pl[0].k === 'str' && pl[0].sym && pl[0].s === 'list') pstart = 1; let pi = pstart;
    for (let vi = 0; pi < pl.length; pi++, vi++) { if (pl[pi].k === 'str' && pl[pi].sym && pl[pi].s === '$') return true; if (vi >= vl.length) return false; if (!patMatch(vl[vi], pl[pi], env)) return false; }
    return vl.length <= (pl.length - pstart);
  }
  return false;
}
function patBind(val, pat, env) {
  if (!pat) return; if (pat.k === 'str') { if (!pat.sym) return; if (pat.s !== '_') env.setLocal(pat.s, val || NIL); return; }
  if (pat.k === 'list' && val) { const pl = pat.list; if (val.k === 'struct' && pl.length && pl[0].k === 'str' && pl[0].sym) { let st = null; try { st = env.get(pl[0].s); } catch (e) { st = null; } if (st && st.k === 'fn' && st.fn && st.fn.isStructCtor) { const names = st.fn.structFields; for (let i = 0; i < names.length && i + 1 < pl.length; i++) { if (val.fields.has(names[i])) patBind(val.fields.get(names[i]), pl[i + 1], env); } return; } } if (val.k !== 'list') return; const vl = val.list; let pstart = 0; if (pl.length && pl[0].k === 'str' && pl[0].sym && pl[0].s === 'list') pstart = 1; let pi = pstart; for (let vi = 0; pi < pl.length; pi++, vi++) { if (pl[pi].k === 'str' && pl[pi].sym && pl[pi].s === '$') { if (pi + 1 < pl.length && pl[pi + 1].k === 'str' && pl[pi + 1].sym && pl[pi + 1].s !== '_') { env.setLocal(pl[pi + 1].s, vList(vl.slice(Math.min(vi, vl.length)))); } return; } if (vi < vl.length) patBind(vl[vi], pl[pi], env); } }
}
function macroSubst(expr, bindings) { if (!expr) return NIL; if (expr.k === 'str' && expr.sym) { return bindings.has(expr.s) ? bindings.get(expr.s) : expr; } if (expr.k === 'list') { const out = []; if (expr.list.length && expr.list[0].k === 'str' && expr.list[0].sym) { const h = expr.list[0].s; if (h === 'unquote' || h === 'unquote-splicing' || h === 'quasiquote' || h === 'quote') { out.push(expr.list[0]); for (let i = 1; i < expr.list.length; i++) out.push(macroSubst(expr.list[i], bindings)); return vList(out); } } for (const el of expr.list) out.push(macroSubst(el, bindings)); return vList(out); } return expr; }
function cloneVal(v) { if (!v) return NIL; switch (v.k) { case 'nil': return NIL; case 'num': return vNum(v.n); case 'str': return vStr(v.s, v.sym); case 'list': return vList(v.list.map(cloneVal)); case 'vector': return vVector(v.vec.map(cloneVal)); case 'map': { const m = new Map(); for (const [key, val] of v.map) m.set(key, cloneVal(val)); return vMap(m); } case 'struct': { const m = new Map(); for (const [key, val] of v.fields) m.set(key, cloneVal(val)); return vStruct(v.stype, m); } default: return v; } }
function funcCall(fnVal, args, env) {
  const f = fnVal.fn; if (f.native) return f.native(args, env);
  let curArgs = args.slice();
  while (true) {
    const local = new Env(f.closure || env); const npos = f.params.length;
    for (let i = 0; i < npos; i++) local.setLocal(f.params[i], i < curArgs.length ? curArgs[i] : NIL);
    let ai = npos;
    if (f.kwParams.length) { const kwArgs = new Map(); while (ai < curArgs.length) { const arg = curArgs[ai]; if (arg.k === 'str' && arg.sym && arg.s.length && arg.s[0] === ':' && ai + 1 < curArgs.length) { kwArgs.set(arg.s.substring(1), curArgs[ai + 1]); ai += 2; } else break; } for (const [name, def] of f.kwParams) { if (kwArgs.has(name)) local.setLocal(name, kwArgs.get(name)); else local.setLocal(name, def ? evalExpr(def, local) : NIL); } } else ai = curArgs.length;
    if (f.rest) { const restArgs = ai < curArgs.length ? curArgs.slice(ai) : []; local.setLocal(f.rest, vList(restArgs)); }
    let r = NIL;
    for (let bi = 0; bi < f.body.length; bi++) {
      if (bi === f.body.length - 1 && !f.isMacro) {
        const sc = isSelfCall(f.body[bi], f.name); if (sc) { const newArgs = []; for (let j = 1; j < sc.list.length; j++) newArgs.push(evalExpr(sc.list[j], local)); curArgs = newArgs; continue; }
        if (f.body[bi].k === 'list' && f.body[bi].list.length && f.body[bi].list[0].k === 'str' && f.body[bi].list[0].s === 'if') { const cond = evalExpr(f.body[bi].list[1], local); if (truthy(cond)) { if (f.body[bi].list.length > 2) { const sc2 = isSelfCall(f.body[bi].list[2], f.name); if (sc2) { const newArgs = []; for (let j = 1; j < sc2.list.length; j++) newArgs.push(evalExpr(sc2.list[j], local)); curArgs = newArgs; break; } return evalExpr(f.body[bi].list[2], local); } return NIL; } else { if (f.body[bi].list.length > 3) { const sc3 = isSelfCall(f.body[bi].list[3], f.name); if (sc3) { const newArgs = []; for (let j = 1; j < sc3.list.length; j++) newArgs.push(evalExpr(sc3.list[j], local)); curArgs = newArgs; break; } return evalExpr(f.body[bi].list[3], local); } return NIL; } }
      }
      r = evalExpr(f.body[bi], local);
    }
    return r;
  }
}
let _loopLimit = 10000;
let _loopCounter = 0;
function _setLoopLimit(n) { _loopLimit = n; }
// ===== 模块表：所有解释器/线程共享（name → { env }），模块环境独立无父链 =====
// 导入=把模块绑定复制到调用方环境（exports 非空时只导入导出名）；删除模块不影响已导入的绑定
const _modules = new Map();
function importModule(name, env, prefix) {
  const mod = _modules.get(name);
  if (!mod) throw new ALBError('ModuleError', 'Module not found: ' + name);
  const keys = mod.env.exports.size ? [...mod.env.exports] : [...mod.env.vars.keys()];
  // 前缀导入：类JS 绑定为字典（m.f 走成员访问），其他方言绑定为 前缀.名字 符号
  if (prefix && env.dialect === 'JSLike') {
    const m = new Map();
    for (const k of keys) { if (mod.env.vars.has(k)) m.set(k, mod.env.vars.get(k)); }
    env.setLocal(String(prefix), vMap(m));
    return NIL;
  }
  const pfx = prefix ? String(prefix) + '.' : '';
  for (const k of keys) {
    if (!mod.env.vars.has(k)) continue;
    env.setLocal(pfx + k, mod.env.vars.get(k));
    if (mod.env.consts.has(k)) env.consts.add(pfx + k);
  }
  return NIL;
}
function evalExpr(expr, env) {
  if (!expr || expr.k === 'nil') return NIL;
  if (expr.k === 'num') return expr;
  if (expr.k === 'str') { if (expr.sym) return env.has(expr.s) ? env.get(expr.s) : expr; return expr; }
  if (expr.k !== 'list' || expr.list.length === 0) return expr;
  const items = expr.list;
  const head = (items[0].k === 'str') ? items[0].s : '';
  // 方言兼容层：求值前把方言语法改写为内核形式（Scheme/Racket/CommonLisp，见 installDialectBindings）
  if (env.dialect && env.dialect !== 'Normal') { const rw = normDialect(items, env.dialect); if (rw !== items) return evalExpr(vList(rw), env); }
  if (head === 'let') { const name = items[1].s; if (items.length >= 5 && items[3].k === 'str' && items[3].sym && items[3].s === '=>') { const f = makeFunc({ name }); if (items[2].k === 'list') { const plist = items[2].list; const start = (plist.length && plist[0].k === 'str' && plist[0].sym && plist[0].s === 'list') ? 1 : 0; for (let i = start; i < plist.length; i++) f.params.push(plist[i].s); } const bodyExpr = items[4]; if (bodyExpr.k === 'list') { const allLists = bodyExpr.list.every(el => el.k === 'list'); f.body = allLists && bodyExpr.list.length ? bodyExpr.list.slice() : [bodyExpr]; } else f.body = [bodyExpr]; extractDoc(f, env); f.closure = env; const v = vFn(f); env.setLocal(name, v); return v; } const val = items.length > 2 ? evalExpr(items[2], env) : NIL; env.setLocal(name, val); return val; }
  if (head === 'define') { if (items[1].k === 'list') { const sig = items[1].list; if (!sig.length) throw new ALBError('SyntaxError', 'define: empty signature'); const name = sig[0].s; const f = makeFunc({ name }); for (let i = 1; i < sig.length; i++) f.params.push(sig[i].s); for (let i = 2; i < items.length; i++) f.body.push(items[i]); extractDoc(f, env); f.closure = env; const v = vFn(f); env.setLocal(name, v); return v; } else { const name = items[1].s; const val = items.length > 2 ? evalExpr(items[2], env) : NIL; env.setLocal(name, val); return val; } }
  if (head === 'let*') { const local = new Env(env); const bindings = items[1].list; for (const b of bindings) { if (b.k !== 'list' || b.list.length < 2) throw new ALBError('SyntaxError', 'let*: expected (name value) pair'); local.setLocal(b.list[0].s, evalExpr(b.list[1], local)); } let r = NIL; for (let i = 2; i < items.length; i++) r = evalExpr(items[i], local); return r; }
  if (head === 'letrec') { const local = new Env(env); const bindings = items[1].list; for (const b of bindings) { if (b.k !== 'list' || b.list.length < 2) throw new ALBError('SyntaxError', 'letrec: expected (name value) pair'); local.setLocal(b.list[0].s, NIL); } for (const b of bindings) local.setLocal(b.list[0].s, evalExpr(b.list[1], local)); let r = NIL; for (let i = 2; i < items.length; i++) r = evalExpr(items[i], local); return r; }
  if (head === 'cond') { for (let i = 1; i < items.length; i++) { const clause = items[i]; if (clause.k !== 'list' || !clause.list.length) throw new ALBError('SyntaxError', 'cond: expected (test expr) clause'); const test = clause.list[0]; if (test.k === 'str' && test.sym && test.s === 'else') { let r = NIL; for (let j = 1; j < clause.list.length; j++) r = evalExpr(clause.list[j], env); return r; } if (truthy(evalExpr(test, env))) { let r = NIL; for (let j = 1; j < clause.list.length; j++) r = evalExpr(clause.list[j], env); return r; } } return NIL; }
  if (head === 'set') { const name = items[1].s; const val = evalExpr(items[2], env); env.set(name, val); return val; }
  if (head === '+=' || head === '-=' || head === '*=' || head === '/=') { const name = items[1].s; const cur = env.get(name); const rhs = evalExpr(items[2], env); let result; if (head === '+=' && (cur.k === 'str' || rhs.k === 'str')) { const v = vStr(valStr(cur) + valStr(rhs)); env.set(name, v); return v; } if (head === '+=') result = cur.n + rhs.n; else if (head === '-=') result = cur.n - rhs.n; else if (head === '*=') result = cur.n * rhs.n; else { if (rhs.n === 0) throw new ALBError('ArithmeticError', 'Division by zero'); result = cur.n / rhs.n; } const v = vNum(result); env.set(name, v); return v; }
  if (head === 'func') { const f = makeFunc({}); let pi = 1; if (pi < items.length && items[pi].k === 'str' && items[pi].sym && pi + 1 < items.length && items[pi + 1].k === 'str' && items[pi + 1].sym && items[pi + 1].s.length && items[pi + 1].s[0] !== ':') { f.name = items[pi].s; pi++; while (pi < items.length && items[pi].k === 'str' && items[pi].sym) f.params.push(items[pi++].s); if (pi < items.length) { if (pi + 1 >= items.length && items[pi].k === 'list') { const allLists = items[pi].list.every(el => el.k === 'list'); f.body = allLists && items[pi].list.length ? items[pi].list.slice() : [items[pi]]; } else f.body = items.slice(pi); } extractDoc(f, env); f.closure = env; return vFn(f); } while (pi < items.length && items[pi].k === 'str' && items[pi].s.length && items[pi].s[0] === ':') { f.caps.push(items[pi].s.substring(1)); pi++; } if (pi < items.length && items[pi].k === 'list') { const plist = items[pi].list; let start = 0; if (plist.length && plist[0].k === 'str' && plist[0].sym && plist[0].s === 'list') start = 1; let seenKw = false; for (let i = start; i < plist.length; i++) { const ps = plist[i].s; if (ps === '&rest' && i + 1 < plist.length) { f.rest = plist[++i].s; break; } if (ps.length && ps[0] === ':' && !seenKw) seenKw = true; if (seenKw && ps.length && ps[0] === ':') { f.kwParams.push([ps.substring(1), i + 1 < plist.length ? plist[++i] : NIL]); } else f.params.push(ps); } pi++; } if (pi < items.length) f.body = items.slice(pi); extractDoc(f, env); f.closure = env; return vFn(f); }
  if (head === 'const') { const name = items[1].s; const val = items.length > 2 ? evalExpr(items[2], env) : NIL; env.setConst(name, val); return val; }
  if (head === 'if') { const cond = evalExpr(items[1], env); return truthy(cond) ? (items.length > 2 ? evalExpr(items[2], env) : NIL) : (items.length > 3 ? evalExpr(items[3], env) : NIL); }
  if (head === 'when') { if (truthy(evalExpr(items[1], env))) { let r = NIL; for (let i = 2; i < items.length; i++) r = evalExpr(items[i], env); return r; } return NIL; }
  if (head === 'while') { let r = NIL; _loopCounter = 0; try { while (truthy(evalExpr(items[1], env))) { _loopCounter++; if (_loopCounter > _loopLimit) throw new ALBError('LoopLimitError', 'Loop exceeded ' + _loopLimit + ' iterations'); try { for (let i = 2; i < items.length; i++) r = evalExpr(items[i], env); } catch (e) { if (e instanceof BreakSignal) break; throw e; } } } catch (e) { if (!(e instanceof BreakSignal)) throw e; } return r; }
  if (head === 'for-i') { if (items.length < 2 || items[1].k !== 'list' || items[1].list.length < 4) throw new ALBError('SyntaxError', 'for-i: expected (var init cond step)'); const spec = items[1].list; const varName = spec[0].s; const local = new Env(env); local.setLocal(varName, evalExpr(spec[1], env)); let r = NIL; _loopCounter = 0; try { while (truthy(evalExpr(spec[2], local))) { _loopCounter++; if (_loopCounter > _loopLimit) throw new ALBError('LoopLimitError', 'Loop exceeded ' + _loopLimit + ' iterations'); try { for (let i = 2; i < items.length; i++) r = evalExpr(items[i], local); evalExpr(spec[3], local); } catch (e) { if (e instanceof BreakSignal) break; throw e; } } } catch (e) { if (!(e instanceof BreakSignal)) throw e; } return r; }
  if (head === 'do') { let r = NIL; for (let i = 1; i < items.length; i++) r = evalExpr(items[i], env); return r; }
  if (head === 'def') return evalExpr(vList([vSym('let'), items[1], items[2]]), env);
  if (head === 'try') { const tryBody = items[1]; const catchClause = items.length > 2 ? items[2] : null; const finallyClause = items.length > 3 ? items[3] : null; let r = NIL; try { r = evalExpr(tryBody, env); } catch (e) { if (catchClause && catchClause.k === 'list' && catchClause.list.length >= 3 && catchClause.list[0].k === 'str' && catchClause.list[0].s === 'catch') { const local = new Env(env); const errVal = e instanceof ALBError ? e.toVal() : vMap({ type: vStr('RuntimeError'), message: vStr(e.message) }); local.setLocal(catchClause.list[1].s, errVal); for (let i = 2; i < catchClause.list.length; i++) r = evalExpr(catchClause.list[i], local); } else throw e; } if (finallyClause) { if (finallyClause.k === 'list' && finallyClause.list.length && finallyClause.list[0].k === 'str' && finallyClause.list[0].s === 'finally') { for (let i = 1; i < finallyClause.list.length; i++) evalExpr(finallyClause.list[i], env); } else evalExpr(finallyClause, env); } return r; }
  if (head === 'match') { const val = evalExpr(items[1], env); for (let i = 2; i + 1 < items.length; i += 2) { const pat = cloneVal(items[i]); const local = new Env(env); if (patMatch(val, pat, local)) { patBind(val, pat, local); return evalExpr(items[i + 1], local); } } throw new ALBError('MatchError', 'No matching pattern for: ' + valStr(val)); }
  if (head === 'use') { const name = items.length > 1 ? valStr(items[1]) : ''; if (!name) throw new ALBError('ModuleError', 'use: expected module name'); let prefix = ''; if (items.length > 3 && items[2].k === 'str' && items[2].sym && items[2].s === ':as') prefix = valStr(items[3]); return importModule(name, env, prefix); }
  if (head === 'quote') return items.length > 1 ? items[1] : NIL;
  if (head === 'function') return items.length > 1 ? evalExpr(items[1], env) : NIL;
  if (head === 'set!') { const name = items[1].s; const val = items.length > 2 ? evalExpr(items[2], env) : NIL; env.setLocal(name, val); return val; }
  if (head === 'quasiquote') { if (items.length < 2) return NIL; const expand = (tmpl) => { if (!tmpl || tmpl.k !== 'list') return tmpl; if (!tmpl.list.length) return tmpl; if (tmpl.list[0].k === 'str' && tmpl.list[0].s === 'unquote') { if (tmpl.list.length < 2) return NIL; const inner = tmpl.list[1]; if (inner.k === 'str' && inner.sym) return env.has(inner.s) ? env.get(inner.s) : inner; if (inner.k === 'num') return inner; return inner; } const result = []; for (let i = 0; i < tmpl.list.length; i++) { const elem = tmpl.list[i]; if (elem.k === 'list' && elem.list.length && elem.list[0].k === 'str' && elem.list[0].s === 'unquote-splicing') { if (elem.list.length < 2) continue; const inner = elem.list[1]; let spliced = inner; if (inner.k === 'str' && inner.sym && env.has(inner.s)) spliced = env.get(inner.s); if (spliced.k === 'list') result.push(...spliced.list); else if (spliced.k === 'vector') result.push(...spliced.vec); } else result.push(expand(elem)); } return vList(result); }; return expand(items[1]); }
  if (head === 'list') { const r = []; for (let i = 1; i < items.length; i++) r.push(evalExpr(items[i], env)); return vList(r); }
  if (head === 'defmacro') { const name = items[1].s; const f = makeFunc({ name, isMacro: true }); if (items[2].k === 'list') { const plist = items[2].list; const start = (plist.length && plist[0].k === 'str' && plist[0].sym && plist[0].s === 'list') ? 1 : 0; for (let i = start; i < plist.length; i++) f.params.push(plist[i].s); } if (items.length > 3) { const bodyExprs = items.slice(3); f.macroBody = bodyExprs.length === 1 ? bodyExprs[0] : vList([vSym('do'), ...bodyExprs]); } else f.macroBody = NIL; env.macros.set(name, vFn(f)); return NIL; }
  if (head === 'export') { for (let i = 1; i < items.length; i++) { if (items[i].k === 'str') env.exports.add(items[i].s); } return NIL; }
  if (head === 'struct') { const name = items[1].s; const fieldNames = []; if (items[2].k === 'list') { const flist = items[2].list; const fstart = (flist.length && flist[0].k === 'str' && flist[0].sym && flist[0].s === 'list') ? 1 : 0; for (let fi = fstart; fi < flist.length; fi++) if (flist[fi].k === 'str') fieldNames.push(flist[fi].s); } const ctor = (args) => { const fields = new Map(); for (let i = 0; i < fieldNames.length; i++) fields.set(fieldNames[i], i < args.length ? args[i] : NIL); return vStruct(name, fields); }; const ctorFn = makeFunc({ name, native: ctor, isNative: true, isStructCtor: true, structFields: fieldNames }); env.setLocal(name, vFn(ctorFn)); const pred = (args) => vNum(args.length && args[0].k === 'struct' && args[0].stype === name ? 1 : 0); env.setLocal(name + '?', vFn(makeFunc({ name: name + '?', native: pred, isNative: true }))); for (const fname of fieldNames) { const acc = (args) => { if (!args.length || args[0].k !== 'struct' || args[0].stype !== name) throw new ALBError('TypeError', name + '-' + fname + ': expected ' + name + ' struct'); return args[0].fields.has(fname) ? args[0].fields.get(fname) : NIL; }; env.setLocal(name + '-' + fname, vFn(makeFunc({ name: name + '-' + fname, native: acc, isNative: true }))); } return NIL; }
  if (items[0].k === 'str' && items[0].sym) { const macroFn = env.getMacro(head); if (macroFn && macroFn.k === 'fn' && macroFn.fn.isMacro) { const mf = macroFn.fn; const bindings = new Map(); const unevalArgs = items.slice(1); for (let i = 0; i < mf.params.length; i++) bindings.set(mf.params[i], i < unevalArgs.length ? unevalArgs[i] : NIL); const expanded = macroSubst(mf.macroBody, bindings); const result = evalExpr(expanded, env); if (result.k === 'list' && result.list.length) return evalExpr(result, env); return result; } }
  const fnVal = evalExpr(items[0], env); if (!fnVal || fnVal.k !== 'fn') throw new ALBError('TypeError', 'Not callable: ' + (fnVal ? valStr(fnVal) : 'nil')); const args = []; if (fnVal.fn.lazyArgs) { for (let i = 1; i < items.length; i++) args.push(vStr(codeText(items[i]))); } else { for (let i = 1; i < items.length; i++) args.push(evalExpr(items[i], env)); } return funcCall(fnVal, args, env);
}
function registerBuiltins(env) {
  const reg = (name, fn) => env.setConst(name, vFn(makeFunc({ name, native: fn, isNative: true })));
  reg('print', (a) => { console.log(a.map(valStr).join(' ')); return NIL; });
  reg('prints', (a) => { console.log(a.map(valStr).join(' ')); return NIL; });
  reg('type', (a) => { if (!a.length) return vStr('nil'); const v = a[0]; if (v.k === 'struct') return vStr(v.stype); return vStr(v.k === 'str' && v.sym ? 'sym' : v.k); });
  reg('len', (a) => { if (!a.length) return vNum(0); const v = a[0]; if (v.k === 'str') return vNum(v.s.length); if (v.k === 'list') return vNum(v.list.length); if (v.k === 'map') return vNum(v.map.size); if (v.k === 'vector') return vNum(v.vec.length); if (v.k === 'struct') return vNum(v.fields.size); return vNum(0); });
  reg('+', (a) => { if (a.length >= 2 && (a[0].k === 'str' || a[1].k === 'str')) { const s = valStr(a[0]) + valStr(a[1]); if (s.length > 1000000) throw new ALBError('RangeError', 'string too long (max 1000000)'); return vStr(s); } let r = 0; for (const v of a) r += v.n || 0; return vNum(r); });
  reg('-', (a) => { if (a.length === 1) return vNum(-a[0].n); let r = a[0].n; for (let i = 1; i < a.length; i++) r -= a[i].n; return vNum(r); });
  reg('*', (a) => { let r = 1; for (const v of a) r *= v.n || 1; return vNum(r); });
  reg('/', (a) => { if (a.length < 2 || a[1].n === 0) throw new ALBError('ArithmeticError', 'Division error'); return vNum(a[0].n / a[1].n); });
  reg('%', (a) => { if (a.length < 2 || a[1].n === 0) throw new ALBError('ArithmeticError', 'Modulo error'); return vNum(a[0].n % a[1].n); });
  reg('^', (a) => a.length < 2 ? vNum(0) : vNum(Math.pow(a[0].n, a[1].n)));
  reg('==', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
  reg('!=', (a) => vNum(valStr(a[0]) !== valStr(a[1]) ? 1 : 0));
  reg('<', (a) => vNum(a[0].n < a[1].n ? 1 : 0));
  reg('>', (a) => vNum(a[0].n > a[1].n ? 1 : 0));
  reg('<=', (a) => vNum(a[0].n <= a[1].n ? 1 : 0));
  reg('>=', (a) => vNum(a[0].n >= a[1].n ? 1 : 0));
  reg('and', (a) => { for (const v of a) if (!truthy(v)) return vNum(0); return vNum(1); });
  reg('or', (a) => { for (const v of a) if (truthy(v)) return vNum(1); return vNum(0); });
  reg('not', (a) => vNum(!truthy(a[0]) ? 1 : 0));
  reg('sqrt', (a) => vNum(Math.sqrt(a[0].n)));
  reg('abs', (a) => vNum(Math.abs(a[0].n)));
  reg('floor', (a) => vNum(Math.floor(a[0].n)));
  reg('ceil', (a) => vNum(Math.ceil(a[0].n)));
  reg('round', (a) => vNum(Math.round(a[0].n)));
  reg('sin', (a) => vNum(Math.sin(a[0].n)));
  reg('cos', (a) => vNum(Math.cos(a[0].n)));
  reg('tan', (a) => vNum(Math.tan(a[0].n)));
  reg('min', (a) => vNum(Math.min(...a.map(v => v.n))));
  reg('max', (a) => vNum(Math.max(...a.map(v => v.n))));
  reg('random', (a) => vNum(Math.random()));
  reg('random-int', (a) => { const min = a.length > 1 ? a[0].n : 0; const max = a.length > 1 ? a[1].n : a[0].n; return vNum(Math.floor(Math.random() * (max - min)) + min); });
  reg('car', (a) => a[0].list.length ? a[0].list[0] : NIL);
  reg('cdr', (a) => vList(a[0].list.slice(1)));
  reg('cons', (a) => { const l = a[1].list.slice(); l.unshift(a[0]); return vList(l); });
  reg('nth', (a) => { const i = a[1].n; return i >= 0 && i < a[0].list.length ? a[0].list[i] : NIL; });
  reg('push', (a) => { const l = a[0].list.slice(); l.push(a[1]); return vList(l); });
  reg('range', (a) => { const start = a.length > 1 ? a[0].n : 0; const end = a.length > 1 ? a[1].n : a[0].n; const step = a.length > 2 ? a[2].n : 1; if (!step || !Number.isFinite(step)) throw new ALBError('RangeError', 'range: step must be a non-zero finite number'); const count = Math.max(0, Math.ceil((end - start) / step)); if (count > 1000000) throw new ALBError('RangeError', 'range: too many elements (max 1000000)'); const r = []; for (let i = start; step > 0 ? i < end : i > end; i += step) r.push(vNum(i)); return vList(r); });
  reg('str', (a) => vStr(a.map(valStr).join('')));
  reg('num', (a) => { try { return vNum(parseFloat(valStr(a[0]))); } catch { return vNum(0); } });
  reg('substr', (a) => vStr(a[0].s.substring(a[1].n, a.length > 2 ? a[1].n + a[2].n : undefined)));
  reg('str-split', (a) => { if (a.length < 2) return vList([]); const s = valStr(a[0]); const sep = valStr(a[1]); if (!sep) return vList([vStr(s)]); return vList(s.split(sep).map(x => vStr(x))); });
  reg('str-join', (a) => { if (!a.length || a[0].k !== 'list') return vStr(''); const sep = a.length > 1 ? valStr(a[1]) : ''; return vStr(a[0].list.map(valStr).join(sep)); });
  reg('str-lower', (a) => vStr(valStr(a[0]).toLowerCase()));
  reg('str-upper', (a) => vStr(valStr(a[0]).toUpperCase()));
  reg('str-trim', (a) => vStr(valStr(a[0]).trim()));
  reg('str-find', (a) => vNum(valStr(a[0]).indexOf(valStr(a[1]))));
  reg('str-replace', (a) => vStr(valStr(a[0]).split(valStr(a[1])).join(valStr(a[2]))));
  reg('map', (a, e) => { if (a[1].k !== 'list') return vList([]); return vList(a[1].list.map(v => funcCall(a[0], [v], e))); });
  reg('filter', (a, e) => { if (a[1].k !== 'list') return vList([]); return vList(a[1].list.filter(v => truthy(funcCall(a[0], [v], e)))); });
  reg('fold', (a, e) => { let acc = a[2]; if (a[1].k === 'list') for (const v of a[1].list) acc = funcCall(a[0], [acc, v], e); return acc; });
  reg('dict', (a) => { const m = new Map(); for (let i = 0; i + 1 < a.length; i += 2) m.set(valStr(a[i]), a[i + 1]); return vMap(m); });
  reg('map-get', (a) => { if (a.length < 2 || a[0].k !== 'map') return NIL; return a[0].map.has(valStr(a[1])) ? a[0].map.get(valStr(a[1])) : NIL; });
  reg('map-set', (a) => { if (a.length < 3 || a[0].k !== 'map') return NIL; const m = new Map(a[0].map); m.set(valStr(a[1]), a[2]); return vMap(m); });
  reg('vector', (a) => vVector(a));
  reg('error', (a) => { throw new ALBError('Error', a.length ? valStr(a[0]) : ''); });
  reg('assert', (a) => { if (!truthy(a[0])) throw new ALBError('AssertionError', a.length > 1 ? valStr(a[1]) : 'Assertion failed'); return NIL; });
  reg('json-parse', (a) => { try { const obj = JSON.parse(valStr(a[0])); return jsToAlb(obj); } catch { return NIL; } });
  reg('json-serialize', (a) => vStr(JSON.stringify(albToJs(a[0]))));
  reg('time-now-ms', (a) => vNum(Date.now()));
  // ===== 扩展内置函数：数学 / 常量 / 类型谓词 / 列表 / 字典 / 字符串 / 高阶 =====
  reg('asin', (a) => vNum(Math.asin(a[0].n)));
  reg('acos', (a) => vNum(Math.acos(a[0].n)));
  reg('atan', (a) => vNum(Math.atan(a[0].n)));
  reg('atan2', (a) => vNum(Math.atan2(a[0].n, a[1].n)));
  reg('log', (a) => vNum(Math.log(a[0].n)));
  reg('exp', (a) => vNum(Math.exp(a[0].n)));
  reg('sign', (a) => vNum(Math.sign(a[0].n)));
  reg('trunc', (a) => vNum(Math.trunc(a[0].n)));
  reg('cbrt', (a) => vNum(Math.cbrt(a[0].n)));
  reg('hypot', (a) => vNum(Math.hypot(...a.map(v => v.n))));
  env.setConst('pi', vNum(Math.PI));
  env.setConst('e', vNum(Math.E));
  env.setConst('true', vNum(1));
  env.setConst('false', vNum(0));
  env.setConst('nil', NIL);
  const pred = (name, test) => reg(name, (a) => vNum(a.length && test(a[0]) ? 1 : 0));
  pred('num?', (v) => v.k === 'num');
  pred('str?', (v) => v.k === 'str' && !v.sym);
  pred('sym?', (v) => v.k === 'str' && !!v.sym);
  pred('list?', (v) => v.k === 'list');
  pred('map?', (v) => v.k === 'map');
  pred('vector?', (v) => v.k === 'vector');
  pred('fn?', (v) => v.k === 'fn');
  pred('struct?', (v) => v.k === 'struct');
  pred('nil?', (v) => !v || v.k === 'nil');
  pred('empty?', (v) => !v || v.k === 'nil' || (v.k === 'str' && !v.s.length) || (v.k === 'list' && !v.list.length) || (v.k === 'map' && !v.map.size) || (v.k === 'vector' && !v.vec.length));
  pred('zero?', (v) => v.k === 'num' && v.n === 0);
  pred('even?', (v) => v.k === 'num' && v.n % 2 === 0);
  pred('odd?', (v) => v.k === 'num' && Math.abs(v.n % 2) === 1);
  reg('reverse', (a) => vList(a.length && a[0].k === 'list' ? a[0].list.slice().reverse() : []));
  reg('sort', (a, e) => { if (!a.length || a[0].k !== 'list') return vList([]); const arr = a[0].list.slice(); const cmp = a.length > 1 && a[1].k === 'fn' ? a[1] : null; arr.sort((x, y) => cmp ? (funcCall(cmp, [x, y], e).n || 0) : (x.k === 'num' && y.k === 'num' ? x.n - y.n : (valStr(x) < valStr(y) ? -1 : valStr(x) > valStr(y) ? 1 : 0))); return vList(arr); });
  reg('slice', (a) => { if (!a.length || a[0].k !== 'list') return vList([]); const start = a.length > 1 ? a[1].n : 0; const end = a.length > 2 ? a[2].n : undefined; return vList(a[0].list.slice(start, end)); });
  reg('concat', (a) => { const r = []; for (const v of a) if (v.k === 'list') { if (r.length + v.list.length > 1000000) throw new ALBError('RangeError', 'concat: list too long (max 1000000)'); for (const x of v.list) r.push(x); } return vList(r); });
  reg('index-of', (a) => { if (a.length < 2 || a[0].k !== 'list') return vNum(-1); const target = valStr(a[1]); for (let i = 0; i < a[0].list.length; i++) if (valStr(a[0].list[i]) === target) return vNum(i); return vNum(-1); });
  reg('contains?', (a) => vNum(a.length >= 2 && a[0].k === 'list' && a[0].list.some(v => valStr(v) === valStr(a[1])) ? 1 : 0));
  reg('take', (a) => vList(a.length && a[0].k === 'list' ? a[0].list.slice(0, Math.max(0, a[1].n)) : []));
  reg('drop', (a) => vList(a.length && a[0].k === 'list' ? a[0].list.slice(Math.max(0, a[1].n)) : []));
  reg('flatten', (a) => { const r = []; if (a.length && a[0].k === 'list') for (const v of a[0].list) { if (v.k === 'list') r.push(...v.list); else r.push(v); } return vList(r); });
  reg('unique', (a) => { if (!a.length || a[0].k !== 'list') return vList([]); const seen = new Set(); const r = []; for (const v of a[0].list) { const key = valStr(v); if (!seen.has(key)) { seen.add(key); r.push(v); } } return vList(r); });
  reg('last', (a) => a.length && a[0].k === 'list' && a[0].list.length ? a[0].list[a[0].list.length - 1] : NIL);
  reg('sum', (a) => { let r = 0; if (a.length && a[0].k === 'list') for (const v of a[0].list) r += v.n || 0; return vNum(r); });
  reg('product', (a) => { let r = 1; if (a.length && a[0].k === 'list') for (const v of a[0].list) r *= v.n || 1; return vNum(r); });
  reg('list->vec', (a) => vVector(a.length && a[0].k === 'list' ? a[0].list.slice() : []));
  reg('vec->list', (a) => vList(a.length && a[0].k === 'vector' ? a[0].vec.slice() : []));
  reg('map-keys', (a) => vList(a.length && a[0].k === 'map' ? Array.from(a[0].map.keys()).map(k => vStr(k)) : []));
  reg('map-values', (a) => vList(a.length && a[0].k === 'map' ? Array.from(a[0].map.values()) : []));
  reg('map-has?', (a) => vNum(a.length >= 2 && a[0].k === 'map' && a[0].map.has(valStr(a[1])) ? 1 : 0));
  reg('map-del', (a) => { if (a.length < 2 || a[0].k !== 'map') return NIL; const m = new Map(a[0].map); m.delete(valStr(a[1])); return vMap(m); });
  reg('map-merge', (a) => { const m = new Map(); for (const v of a) if (v.k === 'map') for (const [k, val] of v.map) m.set(k, val); return vMap(m); });
  reg('str-repeat', (a) => { const s = valStr(a[0]); const n = Math.max(0, a.length > 1 ? a[1].n : 0); if (s.length * n > 1000000) throw new ALBError('RangeError', 'str-repeat: result too long (max 1000000)'); return vStr(s.repeat(n)); });
  reg('str-reverse', (a) => vStr(valStr(a[0]).split('').reverse().join('')));
  reg('str-starts?', (a) => vNum(a.length >= 2 && valStr(a[0]).startsWith(valStr(a[1])) ? 1 : 0));
  reg('str-ends?', (a) => vNum(a.length >= 2 && valStr(a[0]).endsWith(valStr(a[1])) ? 1 : 0));
  reg('char-at', (a) => { const s = valStr(a[0]); const i = a.length > 1 ? a[1].n : 0; return vStr(i >= 0 && i < s.length ? s[i] : ''); });
  reg('apply', (a, e) => { if (!a.length || a[0].k !== 'fn') throw new ALBError('TypeError', 'apply: expected function'); return funcCall(a[0], a.length > 1 && a[1].k === 'list' ? a[1].list.slice() : [], e); });
  reg('identity', (a) => a.length ? a[0] : NIL);
  reg('break', () => { throw new BreakSignal(); });
}
function jsToAlb(obj) { if (obj === null || obj === undefined) return NIL; if (typeof obj === 'number') return vNum(obj); if (typeof obj === 'string') return vStr(obj); if (typeof obj === 'boolean') return vNum(obj ? 1 : 0); if (Array.isArray(obj)) return vList(obj.map(jsToAlb)); if (typeof obj === 'object') { const m = new Map(); for (const [k, v] of Object.entries(obj)) m.set(k, jsToAlb(v)); return vMap(m); } return NIL; }
function albToJs(v) { if (!v || v.k === 'nil') return null; if (v.k === 'num') return v.n; if (v.k === 'str') return v.s; if (v.k === 'list') return v.list.map(albToJs); if (v.k === 'map') { const obj = {}; for (const [k, val] of v.map) obj[k] = albToJs(val); return obj; } if (v.k === 'vector') return v.vec.map(albToJs); return null; }
// ===== 方言兼容层：Scheme/Racket/CommonLisp 语法改写 + 常用绑定 =====
// 在 ALB 内核上叠加方言兼容层（非完整独立内核）：求值时把方言特殊形式改写为内核形式，
// 并安装方言常用函数/常量。quote 内的数据不改写；函数体在调用求值时逐层改写。
function normDialect(items, dialect) {
  const h = (items[0] && items[0].k === 'str' && items[0].sym) ? items[0].s : '';
  if (!h) return items;
  const S = (n) => vSym(n);
  // 逐层改写 body；无变化时返回 null（保持引用相等，避免 evalExpr 钩子无限递归）
  const body = (from) => {
    let changed = false;
    const out = items.slice(from).map(x => {
      if (x && x.k === 'list') { const r = normDialect(x.list, dialect); if (r !== x.list) { changed = true; return vList(r); } }
      return x;
    });
    return changed ? out : null;
  };
  const scheme = dialect === 'Scheme' || dialect === 'Racket';
  if (h === 'quote' || h === 'quasiquote' || h === 'defmacro') return items; // 数据/宏体不改写
  if (scheme) {
    if (h === 'lambda' && items[1] && items[1].k === 'list') return [S('func'), items[1], ...(body(2) || items.slice(2))];
    if (h === 'begin') return [S('do'), ...(body(1) || items.slice(1))];
    if (h === 'unless') return [S('if'), items[1], S('nil'), vList([S('do'), ...(body(2) || items.slice(2))])];
    if (h === 'and' && items.length > 1) { if (items.length === 2) return [S('identity'), items[1]]; let r = items[items.length - 1]; for (let i = items.length - 2; i >= 1; i--) r = vList([S('if'), items[i], r, S('#f')]); return r.list; }
    if (h === 'or' && items.length > 1) { let r = S('#f'); for (let i = items.length - 1; i >= 1; i--) { const tmp = S('__or_' + i); r = vList([S('let*'), vList([vList([tmp, items[i]])]), vList([S('if'), tmp, tmp, r])]); } return r.list; }
    if (h === 'let' && items[1] && items[1].k === 'list') { const bs = items[1].list.map(b => (b && b.k === 'list') ? vList([b.list[0], (b.list[1] && b.list[1].k === 'list') ? vList(normDialect(b.list[1].list, dialect)) : b.list[1]]) : b); return [S('let*'), vList(bs), ...(body(2) || items.slice(2))]; }
    if (h === 'define' && items[1] && items[1].k === 'list') { const b = body(2); return b ? [S('define'), items[1], ...b] : items; }
    if ((h === 'let*' || h === 'letrec') && items[1] && items[1].k === 'list') { const b = body(2); return b ? [S(h), items[1], ...b] : items; } // 绑定对是数据，只改写body
    if (h === 'cond') {
      let changed = false;
      const cs = items.slice(1).map(c => {
        if (c && c.k === 'list' && c.list.length) {
          let cc = false;
          const rest = c.list.slice(1).map(x => { if (x && x.k === 'list') { const r = normDialect(x.list, dialect); if (r !== x.list) { cc = true; return vList(r); } } return x; });
          if (cc) { changed = true; return vList([c.list[0], ...rest]); }
        }
        return c;
      });
      return changed ? [S('cond'), ...cs] : items;
    }
    if (h === 'import' && items.length > 1) return [S('use'), items[1], ...items.slice(2)]; // 透传 :as 前缀
  }
  if (dialect === 'CommonLisp') {
    if (h === 'defun' && items[1] && items[2] && items[2].k === 'list') return [S('define'), vList([items[1], ...items[2].list]), ...(body(3) || items.slice(3))];
    if (h === 'lambda' && items[1] && items[1].k === 'list') return [S('func'), items[1], ...(body(2) || items.slice(2))];
    if (h === 'progn') return [S('do'), ...(body(1) || items.slice(1))];
    if (h === 'unless') return [S('if'), items[1], S('nil'), vList([S('do'), ...(body(2) || items.slice(2))])];
    if (h === 'setq' || h === 'setf') { const out = [S('do')]; for (let i = 1; i + 1 < items.length; i += 2) out.push(vList([S('set!'), items[i], items[i + 1]])); return out; }
    if (h === 'incf' || h === 'decf') return [S(h === 'incf' ? '+=' : '-='), items[1], items.length > 2 ? items[2] : vNum(1)];
    if (h === 'defparameter' || h === 'defvar') return [S('let'), items[1], items.length > 2 ? items[2] : S('nil')];
    if (h === 'let' && items[1] && items[1].k === 'list') { const bs = items[1].list.map(b => (b && b.k === 'list') ? vList([b.list[0], (b.list[1] && b.list[1].k === 'list') ? vList(normDialect(b.list[1].list, dialect)) : (b.list.length > 1 ? b.list[1] : S('nil'))]) : vList([b, S('nil')])); return [S('let*'), vList(bs), ...(body(2) || items.slice(2))]; }
    if (h === 'the') return items.length > 2 ? [S('identity'), items[2]] : items;
    if (h === 'use-package' && items.length > 1) { let m = items[1]; if (m && m.k === 'list' && m.list.length === 2 && m.list[0].k === 'str' && m.list[0].s === 'quote') m = m.list[1]; return [S('use'), m, ...items.slice(2)]; } // 透传 :as 前缀
  }
  // 无匹配规则：原样返回。子表达式在各自求值时经过 evalExpr 入口再次改写，无需在此深递归（避免误改数据列表）
  return items;
}
// 安装方言绑定（返回安装的名字列表，供切换时清理）；reg 复用内核注册风格
function installDialectBindings(env, dialect) {
  const names = [];
  const reg = (name, fn) => { env.setLocal(name, vFn(makeFunc({ name, native: fn, isNative: true }))); names.push(name); };
  const konst = (name, val) => { env.setLocal(name, val); env.consts.add(name); names.push(name); };
  const alias = (name, target) => { try { env.setLocal(name, env.get(target)); names.push(name); } catch (e) {} };
  const scheme = dialect === 'Scheme' || dialect === 'Racket';
  if (scheme) {
    konst('#t', vNum(1)); konst('#f', vNum(0));
    alias('display', 'print'); alias('write', 'print'); alias('length', 'len'); alias('append', 'concat');
    alias('list-ref', 'nth'); alias('list-tail', 'drop'); alias('modulo', '%'); alias('remainder', '%');
    alias('expt', '^'); alias('string-length', 'len'); alias('number->string', 'str'); alias('string->number', 'num');
    alias('string-upcase', 'str-upper'); alias('string-downcase', 'str-lower'); alias('symbol->string', 'str');
    alias('vector->list', 'vec->list'); alias('list->vector', 'list->vec');
    reg('vector-ref', (a) => { const i = a[1].n; return a[0].k === 'vector' && i >= 0 && i < a[0].vec.length ? a[0].vec[i] : NIL; });
    reg('vector-length', (a) => vNum(a[0].k === 'vector' ? a[0].vec.length : 0));
    reg('newline', () => { env.get('print').fn.native([]); return NIL; });
    reg('null?', (a) => vNum(!a.length || !a[0] || a[0].k === 'nil' || (a[0].k === 'list' && !a[0].list.length) ? 1 : 0));
    reg('pair?', (a) => vNum(a.length && a[0].k === 'list' && a[0].list.length ? 1 : 0));
    reg('number?', (a) => vNum(a.length && a[0].k === 'num' ? 1 : 0));
    reg('string?', (a) => vNum(a.length && a[0].k === 'str' && !a[0].sym ? 1 : 0));
    reg('symbol?', (a) => vNum(a.length && a[0].k === 'str' && !!a[0].sym ? 1 : 0));
    reg('boolean?', (a) => vNum(a.length && a[0].k === 'num' && (a[0].n === 0 || a[0].n === 1) ? 1 : 0));
    reg('procedure?', (a) => vNum(a.length && a[0].k === 'fn' ? 1 : 0));
    reg('eq?', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('eqv?', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('equal?', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('string=?', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('string-append', (a) => vStr(a.map(valStr).join('')));
    reg('substring', (a) => vStr(valStr(a[0]).substring(a[1].n, a.length > 2 ? a[2].n : undefined)));
    reg('string->symbol', (a) => vSym(valStr(a[0])));
    reg('quotient', (a) => vNum(Math.trunc(a[0].n / a[1].n)));
    reg('gcd', (a) => { const g = (x, y) => y ? g(y, x % y) : Math.abs(x); return vNum(a.reduce((acc, v) => g(acc, v.n), 0)); });
    reg('lcm', (a) => { const g = (x, y) => y ? g(y, x % y) : Math.abs(x); return vNum(a.reduce((acc, v) => acc ? Math.abs(acc * v.n) / g(acc, v.n) : Math.abs(v.n), 0)); });
    reg('positive?', (a) => vNum(a[0].n > 0 ? 1 : 0));
    reg('negative?', (a) => vNum(a[0].n < 0 ? 1 : 0));
    reg('member', (a) => { if (!a[0] || a[0].k !== 'list') return vNum(0); const l = a[0].list; for (let i = 0; i < l.length; i++) if (valStr(l[i]) === valStr(a[1])) return vList(l.slice(i)); return vNum(0); });
    reg('assoc', (a) => { if (!a[0] || a[0].k !== 'list') return vNum(0); for (const p of a[0].list) if (p.k === 'list' && p.list.length && valStr(p.list[0]) === valStr(a[1])) return p; return vNum(0); });
    reg('for-each', (a, e) => { if (a[1] && a[1].k === 'list') for (const v of a[1].list) funcCall(a[0], [v], e); return NIL; });
    reg('make-vector', (a) => { const n = Math.max(0, a[0].n | 0); if (n > 1000000) throw new ALBError('RangeError', 'make-vector: too many elements (max 1000000)'); const fill = a.length > 1 ? a[1] : NIL; return vVector(new Array(n).fill(fill)); });
    reg('void', () => NIL);
    reg('error', (a) => { throw new ALBError('Error', a.map(valStr).join(' ')); });
    if (dialect === 'Racket') {
      reg('add1', (a) => vNum(a[0].n + 1)); reg('sub1', (a) => vNum(a[0].n - 1));
      alias('displayln', 'print'); alias('first', 'car'); alias('rest', 'cdr');
      konst('empty', NIL);
      reg('cons?', (a) => vNum(a.length && a[0].k === 'list' && a[0].list.length ? 1 : 0));
      reg('void?', (a) => vNum(!a.length || !a[0] || a[0].k === 'nil' ? 1 : 0));
    }
  }
  if (dialect === 'CommonLisp') {
    konst('t', vNum(1));
    alias('prin1', 'print'); alias('princ', 'print');
    reg('1+', (a) => vNum(a[0].n + 1)); reg('1-', (a) => vNum(a[0].n - 1));
    alias('mod', '%'); alias('rem', '%'); alias('expt', '^'); alias('length', 'len'); alias('append', 'concat');
    alias('nthcdr', 'drop'); alias('string-upcase', 'str-upper'); alias('string-downcase', 'str-lower');
    reg('null', (a) => vNum(!a.length || !a[0] || a[0].k === 'nil' ? 1 : 0));
    reg('atom', (a) => vNum(!a.length || !a[0] || a[0].k !== 'list' ? 1 : 0));
    reg('consp', (a) => vNum(a.length && a[0].k === 'list' && a[0].list.length ? 1 : 0));
    reg('listp', (a) => vNum(!a.length || !a[0] || a[0].k === 'nil' || a[0].k === 'list' ? 1 : 0));
    reg('numberp', (a) => vNum(a.length && a[0].k === 'num' ? 1 : 0));
    reg('stringp', (a) => vNum(a.length && a[0].k === 'str' && !a[0].sym ? 1 : 0));
    reg('symbolp', (a) => vNum(a.length && a[0].k === 'str' && !!a[0].sym ? 1 : 0));
    reg('functionp', (a) => vNum(a.length && a[0].k === 'fn' ? 1 : 0));
    reg('eq', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('eql', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('equal', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('equalp', (a) => vNum(valStr(a[0]).toLowerCase() === valStr(a[1]).toLowerCase() ? 1 : 0));
    reg('string=', (a) => vNum(valStr(a[0]) === valStr(a[1]) ? 1 : 0));
    reg('mapcar', (a, e) => { if (!a[1] || a[1].k !== 'list') return vList([]); return vList(a[1].list.map(v => funcCall(a[0], [v], e))); });
    reg('funcall', (a, e) => funcCall(a[0], a.slice(1), e));
    reg('reduce', (a, e) => { let acc = a.length > 2 ? a[2] : (a[1] && a[1].k === 'list' && a[1].list.length ? a[1].list[0] : NIL); const l = a[1] && a[1].k === 'list' ? (a.length > 2 ? a[1].list : a[1].list.slice(1)) : []; for (const v of l) acc = funcCall(a[0], [acc, v], e); return acc; });
    reg('remove', (a) => { if (!a[1] || a[1].k !== 'list') return vList([]); return vList(a[1].list.filter(v => valStr(v) !== valStr(a[0]))); });
    reg('member', (a) => { if (!a[1] || a[1].k !== 'list') return NIL; const l = a[1].list; for (let i = 0; i < l.length; i++) if (valStr(l[i]) === valStr(a[0])) return vList(l.slice(i)); return NIL; });
    reg('assoc', (a) => { if (!a[1] || a[1].k !== 'list') return NIL; for (const p of a[1].list) if (p.k === 'list' && p.list.length && valStr(p.list[0]) === valStr(a[0])) return p; return NIL; });
    reg('subseq', (a) => { const s = a[0]; if (s.k === 'str') return vStr(s.s.substring(a[1].n, a.length > 2 ? a[2].n : undefined)); if (s.k === 'list') return vList(s.list.slice(a[1].n, a.length > 2 ? a[2].n : undefined)); return NIL; });
    reg('search', (a) => vNum(valStr(a[1]).indexOf(valStr(a[0]))));
    reg('concatenate', (a) => { if (a.length > 1 && a[1].k === 'str') return vStr(a.slice(1).map(valStr).join('')); const r = []; for (const v of a.slice(1)) if (v.k === 'list') r.push(...v.list); return vList(r); });
    let gensymN = 0;
    reg('gensym', () => vSym('G' + (++gensymN)));
    reg('boundp', (a, e) => vNum(a.length && a[0].k === 'str' && e.has(a[0].s) ? 1 : 0));
    reg('fboundp', (a, e) => { if (!a.length || a[0].k !== 'str') return vNum(0); try { const v = e.get(a[0].s); return vNum(v.k === 'fn' ? 1 : 0); } catch (err) { return vNum(0); } });
    reg('format', (a) => { const dest = a[0]; const ctrl = valStr(a[1]); let ai = 2; const s = ctrl.replace(/~[aA%]/g, (m) => m === '~%' ? '\n' : (ai < a.length ? valStr(a[ai++]) : '')); if (truthy(dest)) { env.get('print').fn.native([vStr(s)]); return NIL; } return vStr(s); });
    reg('values', (a) => a.length ? a[0] : NIL);
  }
  if (dialect === 'JSLike') {
    // 类JS 用 require("模块名") 导入模块，第二参为前缀（绑定为字典，m.f 成员访问）；其余绑定仍来自 ALB 环境
    reg('require', (a, e) => importModule(valStr(a[0]), e, a.length > 1 ? valStr(a[1]) : ''));
  }
  return names;
}
// ===== 类JS 方言（JSLike）：JS 子集语法前端 =====
// 语法是 JS（let/function/if/for/箭头函数/数组/对象/成员访问），但没有 JS 标准库：
// 标识符只解析到 ALB 环境绑定（print/len/map 等），调用走 funcCall，帽子函数/循环限制照常生效。
function jsLex(src) {
  const toks = []; let i = 0, ln = 1;
  const isIdStart = (c) => /[A-Za-z_$]/.test(c), isIdPart = (c) => /[A-Za-z0-9_$]/.test(c);
  const OPS = ['===', '!==', '**=', '=>', '==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '**'];
  while (i < src.length) {
    const c = src[i];
    if (c === '\n') { ln++; i++; continue; }
    if (c === ' ' || c === '\t' || c === '\r' || c === '\f' || c === '\v') { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { i += 2; while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') ln++; i++; } i += 2; continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let j = i;
      if (c === '0' && (src[i + 1] === 'x' || src[i + 1] === 'X')) { j = i + 2; while (j < src.length && /[0-9a-fA-F]/.test(src[j])) j++; }
      else { while (j < src.length && /[0-9.]/.test(src[j])) j++; if (src[j] === 'e' || src[j] === 'E') { j++; if (src[j] === '+' || src[j] === '-') j++; while (j < src.length && /[0-9]/.test(src[j])) j++; } }
      toks.push({ t: 'num', v: Number(src.slice(i, j)), ln }); i = j; continue;
    }
    if (c === '"' || c === "'") {
      const q = c; i++; let s = '';
      while (i < src.length && src[i] !== q) { if (src[i] === '\\') { i++; const e = src[i++]; s += e === 'n' ? '\n' : e === 't' ? '\t' : e === 'r' ? '\r' : e; } else { if (src[i] === '\n') ln++; s += src[i++]; } }
      i++; toks.push({ t: 'str', v: s, ln }); continue;
    }
    if (isIdStart(c)) { let j = i; while (j < src.length) { if (isIdPart(src[j])) { j++; continue; } if (src[j] === '-' && /[A-Za-z]/.test(src[j + 1] || '')) { j++; continue; } break; } toks.push({ t: 'id', v: src.slice(i, j), ln }); i = j; continue; } // 连字符后跟字母才并入标识符（str-repeat），否则是减号/自减（a-b、i--）
    let matched = false;
    for (const op of OPS) { if (src.startsWith(op, i)) { toks.push({ t: op, ln }); i += op.length; matched = true; break; } }
    if (matched) continue;
    if ('+-*/%<>=!?:;,.(){}[]'.includes(c)) { toks.push({ t: c, ln }); i++; continue; }
    throw new ALBError('SyntaxError', '类JS: unexpected character "' + c + '" (line ' + ln + ')');
  }
  toks.push({ t: 'eof', ln });
  return toks;
}
const JS_PREC = { '||': 1, '&&': 2, '==': 3, '!=': 3, '===': 3, '!==': 3, '<': 4, '<=': 4, '>': 4, '>=': 4, '+': 5, '-': 5, '*': 6, '/': 6, '%': 6, '**': 7 };
class JSParser {
  constructor(toks) { this.toks = toks; this.pos = 0; this.depth = 0; } // depth：嵌套深度护栏，防深嵌套源码爆栈
  pk() { return this.toks[this.pos]; }
  nx() { return this.toks[this.pos++]; }
  at(t) { return this.pk().t === t; }
  eat(t) { if (this.at(t)) { this.pos++; return true; } return false; }
  expect(t) { if (!this.eat(t)) { const tk = this.pk(); throw new ALBError('SyntaxError', '类JS: expected "' + t + '" got "' + (tk.v !== undefined ? tk.v : tk.t) + '" (line ' + tk.ln + ')'); } }
  semi() { this.eat(';'); }
  parseProgram() { const body = []; while (!this.at('eof')) body.push(this.stmt()); return { type: 'Program', body }; }
  block() { this.expect('{'); const body = []; while (!this.at('}') && !this.at('eof')) body.push(this.stmt()); this.expect('}'); return { type: 'Block', body }; }
  params() { this.expect('('); const ps = []; while (this.at('id')) { ps.push(this.nx().v); if (!this.eat(',')) break; } this.expect(')'); return ps; }
  stmt() {
    if (++this.depth > 200) { this.depth--; throw new ALBError('SyntaxError', '类JS: statement nesting too deep (max 200)'); }
    try { return this.stmtInner(); } finally { this.depth--; }
  }
  stmtInner() {
    const tk = this.pk();
    if (tk.t === '{') { const b = this.block(); this.semi(); return b; } // 块后分号可选，但不能把后续 else/while 当表达式
    if (tk.t === 'id') {
      const w = tk.v;
      if (w === 'let' || w === 'const' || w === 'var') { this.nx(); const name = this.nx(); if (name.t !== 'id') throw new ALBError('SyntaxError', '类JS: expected variable name (line ' + name.ln + ')'); let init = null; if (this.eat('=')) init = this.expr(); this.semi(); return { type: 'Var', name: name.v, kind: w, init }; }
      if (w === 'function') { this.nx(); const name = this.nx(); if (name.t !== 'id') throw new ALBError('SyntaxError', '类JS: expected function name'); const ps = this.params(); const body = this.block(); return { type: 'FuncDecl', name: name.v, params: ps, body }; }
      if (w === 'if') { this.nx(); this.expect('('); const test = this.expr(); this.expect(')'); const cons = this.stmt(); let alt = null; if (this.at('id') && this.pk().v === 'else') { this.nx(); alt = this.stmt(); } return { type: 'If', test, cons, alt }; }
      if (w === 'while') { this.nx(); this.expect('('); const test = this.expr(); this.expect(')'); return { type: 'While', test, body: this.stmt() }; }
      if (w === 'do') { this.nx(); const body = this.stmt(); const wt = this.nx(); if (wt.t !== 'id' || wt.v !== 'while') throw new ALBError('SyntaxError', '类JS: expected while after do'); this.expect('('); const test = this.expr(); this.expect(')'); this.semi(); return { type: 'DoWhile', test, body }; }
      if (w === 'for') {
        this.nx(); this.expect('(');
        const save = this.pos;
        if (this.at('id') && (this.pk().v === 'let' || this.pk().v === 'const' || this.pk().v === 'var')) this.nx();
        if (this.at('id') && this.toks[this.pos + 1] && this.toks[this.pos + 1].t === 'id' && (this.toks[this.pos + 1].v === 'of' || this.toks[this.pos + 1].v === 'in')) {
          const name = this.nx().v; const isOf = this.nx().v === 'of'; const iter = this.expr(); this.expect(')');
          return { type: 'ForOf', name, isOf, iter, body: this.stmt() };
        }
        this.pos = save;
        let init = null;
        if (!this.at(';')) {
          if (this.at('id') && (this.pk().v === 'let' || this.pk().v === 'const' || this.pk().v === 'var')) { const kw = this.nx().v; const name = this.nx().v; let vi = null; if (this.eat('=')) vi = this.expr(); init = { type: 'Var', name, kind: kw, init: vi }; }
          else init = { type: 'ExprStmt', expr: this.expr() };
        }
        this.expect(';');
        const test = this.at(';') ? null : this.expr(); this.expect(';');
        const step = this.at(')') ? null : this.expr(); this.expect(')');
        return { type: 'For', init, test, step, body: this.stmt() };
      }
      if (w === 'return') { this.nx(); let arg = null; if (!this.at(';') && !this.at('}') && !this.at('eof')) arg = this.expr(); this.semi(); return { type: 'Return', arg }; }
      if (w === 'break') { this.nx(); this.semi(); return { type: 'Break' }; }
      if (w === 'continue') { this.nx(); this.semi(); return { type: 'Continue' }; }
      if (w === 'try') {
        this.nx(); const body = this.block(); let catchParam = null, catchBody = null, finallyBody = null;
        if (this.at('id') && this.pk().v === 'catch') { this.nx(); if (this.eat('(')) { const pt = this.nx(); if (pt.t !== 'id') throw new ALBError('SyntaxError', '类JS: expected catch parameter'); catchParam = pt.v; this.expect(')'); } catchBody = this.block(); }
        if (this.at('id') && this.pk().v === 'finally') { this.nx(); finallyBody = this.block(); }
        return { type: 'Try', body, catchParam, catchBody, finallyBody };
      }
    }
    const e = this.expr(); this.semi(); return { type: 'ExprStmt', expr: e };
  }
  expr() { if (++this.depth > 200) { this.depth--; throw new ALBError('SyntaxError', '类JS: expression nesting too deep (max 200)'); } try { return this.assign(); } finally { this.depth--; } }
  assign() {
    if (this.at('id') && this.toks[this.pos + 1] && this.toks[this.pos + 1].t === '=>') { const name = this.nx().v; this.nx(); return this.arrowBody([name]); }
    if (this.at('(')) { const save = this.pos; const ps = this.tryArrowParams(); if (ps !== null) return this.arrowBody(ps); this.pos = save; }
    const left = this.ternary();
    const t = this.pk().t;
    if (t === '=' || t === '+=' || t === '-=' || t === '*=' || t === '/=' || t === '%=' || t === '**=') { this.nx(); return { type: 'Assign', op: t, target: left, value: this.assign() }; }
    return left;
  }
  tryArrowParams() { // 已处于 '('：扫描配对括号后是否跟 '=>'，是则解析参数表，否则返回 null 由调用方回退
    let depth = 0, j = this.pos;
    for (; j < this.toks.length; j++) { const t = this.toks[j].t; if (t === '(') depth++; else if (t === ')') { depth--; if (!depth) break; } else if (t === 'eof') return null; }
    if (!this.toks[j + 1] || this.toks[j + 1].t !== '=>') return null;
    const inner = this.toks.slice(this.pos + 1, j); const ps = [];
    for (let k = 0; k < inner.length; k++) { if (inner[k].t !== 'id') return null; ps.push(inner[k].v); if (k + 1 < inner.length) { if (inner[k + 1].t !== ',') return null; k++; } }
    this.pos = j + 2; return ps;
  }
  arrowBody(params) { if (this.at('{')) return { type: 'Arrow', params, body: this.block(), isExpr: false }; return { type: 'Arrow', params, body: this.assign(), isExpr: true }; }
  ternary() { const c = this.binary(0); if (this.eat('?')) { const a = this.assign(); this.expect(':'); const b = this.assign(); return { type: 'Cond', test: c, cons: a, alt: b }; }
    return c; }
  binary(min) {
    let left = this.unary();
    for (;;) { const t = this.pk().t; const p = JS_PREC[t]; if (p === undefined || p < min) break; this.nx(); const right = t === '**' ? this.binary(p) : this.binary(p + 1); left = { type: 'Binary', op: t, left, right }; }
    return left;
  }
  unary() {
    const t = this.pk().t;
    if (t === '!' || t === '-' || t === '+') { this.nx(); return { type: 'Unary', op: t, arg: this.unary() }; }
    if (t === '++' || t === '--') { this.nx(); return { type: 'Update', op: t, arg: this.unary(), prefix: true }; }
    return this.postfix();
  }
  postfix() {
    let e = this.primary();
    for (;;) {
      if (this.eat('.')) { const id = this.nx(); if (id.t !== 'id') throw new ALBError('SyntaxError', '类JS: expected property name'); e = { type: 'Member', obj: e, prop: id.v, computed: false }; }
      else if (this.eat('[')) { const idx = this.expr(); this.expect(']'); e = { type: 'Member', obj: e, prop: idx, computed: true }; }
      else if (this.eat('(')) { const args = []; while (!this.at(')') && !this.at('eof')) { args.push(this.assign()); if (!this.eat(',')) break; } this.expect(')'); e = { type: 'Call', callee: e, args }; }
      else if (this.at('++') || this.at('--')) { e = { type: 'Update', op: this.nx().t, arg: e, prefix: false }; }
      else break;
    }
    return e;
  }
  primary() {
    const tk = this.nx();
    if (tk.t === 'num') return { type: 'Num', v: tk.v };
    if (tk.t === 'str') return { type: 'Str', v: tk.v };
    if (tk.t === 'id') {
      if (tk.v === 'true') return { type: 'Num', v: 1 };
      if (tk.v === 'false') return { type: 'Num', v: 0 };
      if (tk.v === 'null' || tk.v === 'undefined' || tk.v === 'nil') return { type: 'Nil' };
      if (tk.v === 'function') { let name = ''; if (this.at('id')) name = this.nx().v; const ps = this.params(); const body = this.block(); return { type: 'FuncExpr', name, params: ps, body }; }
      return { type: 'Id', name: tk.v };
    }
    if (tk.t === '(') { const e = this.expr(); this.expect(')'); return e; }
    if (tk.t === '[') { const items = []; while (!this.at(']') && !this.at('eof')) { items.push(this.assign()); if (!this.eat(',')) break; } this.expect(']'); return { type: 'Array', items }; }
    if (tk.t === '{') { const entries = []; while (!this.at('}') && !this.at('eof')) { const kt = this.nx(); if (kt.t !== 'id' && kt.t !== 'str' && kt.t !== 'num') throw new ALBError('SyntaxError', '类JS: expected object key (line ' + kt.ln + ')'); this.expect(':'); entries.push([String(kt.v), this.assign()]); if (!this.eat(',')) break; } this.expect('}'); return { type: 'Object', entries }; }
    throw new ALBError('SyntaxError', '类JS: unexpected token "' + (tk.v !== undefined ? tk.v : tk.t) + '" (line ' + tk.ln + ')');
  }
}
class JSReturn { constructor(value) { this.value = value; } }
class JSContinue {}
const JS_CONTINUE = new JSContinue();
function jsToNum(v) { if (!v || v.k === 'nil') return 0; if (v.k === 'num') return v.n; const n = Number(valStr(v)); return Number.isNaN(n) ? 0 : n; }
function jsEq(a, b) { const an = !a || a.k === 'nil', bn = !b || b.k === 'nil'; if (an || bn) return an && bn; if (a.k === 'num' && b.k === 'num') return a.n === b.n; return valStr(a) === valStr(b); }
function jsMemberGet(obj, key) {
  if (!obj || obj.k === 'nil') throw new ALBError('TypeError', '类JS: cannot read property "' + key + '" of nil');
  if (obj.k === 'map') return obj.map.has(key) ? obj.map.get(key) : NIL;
  if (key === 'length') { if (obj.k === 'list') return vNum(obj.list.length); if (obj.k === 'vector') return vNum(obj.vec.length); if (obj.k === 'str') return vNum(obj.s.length); }
  const i = Number(key);
  if (obj.k === 'list') return Number.isInteger(i) && i >= 0 && i < obj.list.length ? obj.list[i] : NIL;
  if (obj.k === 'vector') return Number.isInteger(i) && i >= 0 && i < obj.vec.length ? obj.vec[i] : NIL;
  if (obj.k === 'str') return Number.isInteger(i) && i >= 0 && i < obj.s.length ? vStr(obj.s[i]) : NIL;
  return NIL;
}
function jsMemberSet(obj, key, val) {
  if (obj && obj.k === 'map') { obj.map.set(key, val); return val; }
  if (obj && obj.k === 'list') { const i = Number(key); if (Number.isInteger(i) && i >= 0) { if (i >= 1000000) throw new ALBError('RangeError', '类JS: array index too large (max 999999)'); while (obj.list.length <= i) obj.list.push(NIL); obj.list[i] = val; } return val; }
  throw new ALBError('TypeError', '类JS: cannot assign property "' + key + '"');
}
function jsBinaryOp(op, a, b) {
  switch (op) {
    case '+': { if ((a && a.k === 'str' && !a.sym) || (b && b.k === 'str' && !b.sym)) { const s = valStr(a) + valStr(b); if (s.length > 1000000) throw new ALBError('RangeError', '类JS: string too long (max 1000000)'); return vStr(s); } return vNum(jsToNum(a) + jsToNum(b)); }
    case '-': return vNum(jsToNum(a) - jsToNum(b));
    case '*': return vNum(jsToNum(a) * jsToNum(b));
    case '/': return vNum(jsToNum(a) / jsToNum(b));
    case '%': return vNum(jsToNum(a) % jsToNum(b));
    case '**': return vNum(Math.pow(jsToNum(a), jsToNum(b)));
    case '==': case '===': return vNum(jsEq(a, b) ? 1 : 0);
    case '!=': case '!==': return vNum(jsEq(a, b) ? 0 : 1);
    case '<': case '<=': case '>': case '>=': {
      if (a && b && a.k === 'str' && b.k === 'str') { const x = valStr(a), y = valStr(b); return vNum((op === '<' ? x < y : op === '<=' ? x <= y : op === '>' ? x > y : x >= y) ? 1 : 0); }
      const x = jsToNum(a), y = jsToNum(b); return vNum((op === '<' ? x < y : op === '<=' ? x <= y : op === '>' ? x > y : x >= y) ? 1 : 0);
    }
  }
  throw new ALBError('SyntaxError', '类JS: unknown operator ' + op);
}
function jsMakeFunc(n, env) {
  const params = n.params;
  const native = (args) => {
    const local = new Env(env);
    for (let i = 0; i < params.length; i++) local.setLocal(params[i], i < args.length ? args[i] : NIL);
    if (n.isExpr) return jsEval(n.body, local);
    try { jsExec(n.body.body, local); } catch (e) { if (e instanceof JSReturn) return e.value; throw e; }
    return NIL;
  };
  return vFn(makeFunc({ name: n.name || '', native, isNative: true }));
}
// 递归深度护栏：JS 函数是 native 闭包无 TCO，深递归会爆原生栈，改为可捕获的 ALBError
let _jsDepth = 0;
function jsEval(n, env) {
  if (++_jsDepth > 512) { _jsDepth--; throw new ALBError('RecursionLimitError', '类JS: recursion depth exceeded 512'); }
  try { return jsEvalInner(n, env); } finally { _jsDepth--; }
}
function jsEvalInner(n, env) {
  switch (n.type) {
    case 'Num': return vNum(n.v);
    case 'Str': return vStr(n.v);
    case 'Nil': return NIL;
    case 'Id': return env.get(n.name); // 无 JS 标准库：未绑定标识符直接 NameError
    case 'Array': return vList(n.items.map(x => jsEval(x, env)));
    case 'Object': { const m = new Map(); for (const [k, x] of n.entries) m.set(k, jsEval(x, env)); return vMap(m); }
    case 'Member': { const obj = jsEval(n.obj, env); const key = n.computed ? valStr(jsEval(n.prop, env)) : n.prop; return jsMemberGet(obj, key); }
    case 'Call': {
      let fnVal;
      if (n.callee.type === 'Member') { const obj = jsEval(n.callee.obj, env); const key = n.callee.computed ? valStr(jsEval(n.callee.prop, env)) : n.callee.prop; fnVal = jsMemberGet(obj, key); }
      else fnVal = jsEval(n.callee, env);
      if (!fnVal || fnVal.k !== 'fn') throw new ALBError('TypeError', '类JS: not callable: ' + (n.callee.type === 'Id' ? n.callee.name : valStr(fnVal)));
      return funcCall(fnVal, n.args.map(x => jsEval(x, env)), env);
    }
    case 'Unary': { const v = jsEval(n.arg, env); if (n.op === '!') return vNum(truthy(v) ? 0 : 1); if (n.op === '-') return vNum(-jsToNum(v)); return vNum(jsToNum(v)); }
    case 'Update': {
      const t = n.arg; let get, set;
      if (t.type === 'Id') { get = () => env.get(t.name); set = (v) => env.set(t.name, v); }
      else if (t.type === 'Member') { const obj = jsEval(t.obj, env); const key = t.computed ? valStr(jsEval(t.prop, env)) : t.prop; get = () => jsMemberGet(obj, key); set = (v) => jsMemberSet(obj, key, v); }
      else throw new ALBError('SyntaxError', '类JS: invalid ++/-- target');
      const old = jsToNum(get()); const nv = vNum(n.op === '++' ? old + 1 : old - 1); set(nv); return n.prefix ? nv : vNum(old);
    }
    case 'Binary': {
      if (n.op === '&&') { const a = jsEval(n.left, env); return truthy(a) ? jsEval(n.right, env) : a; }
      if (n.op === '||') { const a = jsEval(n.left, env); return truthy(a) ? a : jsEval(n.right, env); }
      return jsBinaryOp(n.op, jsEval(n.left, env), jsEval(n.right, env));
    }
    case 'Cond': return truthy(jsEval(n.test, env)) ? jsEval(n.cons, env) : jsEval(n.alt, env);
    case 'Assign': {
      const t = n.target; let get, set;
      if (t.type === 'Id') { get = () => env.has(t.name) ? env.get(t.name) : NIL; set = (v) => env.set(t.name, v); }
      else if (t.type === 'Member') { const obj = jsEval(t.obj, env); const key = t.computed ? valStr(jsEval(t.prop, env)) : t.prop; get = () => jsMemberGet(obj, key); set = (v) => jsMemberSet(obj, key, v); }
      else throw new ALBError('SyntaxError', '类JS: invalid assignment target');
      let val = jsEval(n.value, env);
      if (n.op !== '=') val = jsBinaryOp(n.op.slice(0, -1), get(), val);
      set(val); return val;
    }
    case 'Arrow': case 'FuncExpr': return jsMakeFunc(n, env);
  }
  throw new ALBError('SyntaxError', '类JS: unknown expression ' + n.type);
}
function jsExec(stmts, env) { let r = NIL; for (const s of stmts) r = jsStmt(s, env); return r; }
function jsStmt(s, env) {
  switch (s.type) {
    case 'ExprStmt': return jsEval(s.expr, env);
    case 'Var': { const v = s.init ? jsEval(s.init, env) : NIL; env.setLocal(s.name, v); if (s.kind === 'const') env.consts.add(s.name); return v; }
    case 'FuncDecl': { const f = jsMakeFunc(s, env); env.setLocal(s.name, f); return f; }
    case 'Block': { const local = new Env(env); return jsExec(s.body, local); }
    case 'If': return truthy(jsEval(s.test, env)) ? jsStmt(s.cons, env) : (s.alt ? jsStmt(s.alt, env) : NIL);
    case 'While': {
      let r = NIL;
      try { while (truthy(jsEval(s.test, env))) { _loopCounter++; if (_loopCounter > _loopLimit) throw new ALBError('LoopLimitError', 'Loop exceeded ' + _loopLimit + ' iterations'); try { r = jsStmt(s.body, env); } catch (e) { if (e instanceof BreakSignal) break; if (e === JS_CONTINUE) continue; throw e; } } } catch (e) { if (!(e instanceof BreakSignal)) throw e; }
      return r;
    }
    case 'DoWhile': {
      let r = NIL;
      try { do { _loopCounter++; if (_loopCounter > _loopLimit) throw new ALBError('LoopLimitError', 'Loop exceeded ' + _loopLimit + ' iterations'); try { r = jsStmt(s.body, env); } catch (e) { if (e instanceof BreakSignal) break; if (e === JS_CONTINUE) continue; throw e; } } while (truthy(jsEval(s.test, env))); } catch (e) { if (!(e instanceof BreakSignal)) throw e; }
      return r;
    }
    case 'For': {
      const local = new Env(env); if (s.init) jsStmt(s.init, local);
      let r = NIL;
      try { while (!s.test || truthy(jsEval(s.test, local))) { _loopCounter++; if (_loopCounter > _loopLimit) throw new ALBError('LoopLimitError', 'Loop exceeded ' + _loopLimit + ' iterations'); try { r = jsStmt(s.body, local); if (s.step) jsEval(s.step, local); } catch (e) { if (e instanceof BreakSignal) break; if (e === JS_CONTINUE) { if (s.step) jsEval(s.step, local); continue; } throw e; } } } catch (e) { if (!(e instanceof BreakSignal)) throw e; }
      return r;
    }
    case 'ForOf': {
      const iter = jsEval(s.iter, env); const local = new Env(env); let r = NIL;
      let items;
      if (s.isOf) items = iter && iter.k === 'list' ? iter.list : iter && iter.k === 'vector' ? iter.vec : iter && iter.k === 'str' ? iter.s.split('').map(vStr) : iter && iter.k === 'map' ? Array.from(iter.map.values()) : [];
      else items = iter && iter.k === 'map' ? Array.from(iter.map.keys()).map(vStr) : iter && iter.k === 'list' ? iter.list.map((_, i) => vNum(i)) : [];
      try { for (const v of items) { _loopCounter++; if (_loopCounter > _loopLimit) throw new ALBError('LoopLimitError', 'Loop exceeded ' + _loopLimit + ' iterations'); local.setLocal(s.name, v); try { r = jsStmt(s.body, local); } catch (e) { if (e instanceof BreakSignal) break; if (e === JS_CONTINUE) continue; throw e; } } } catch (e) { if (!(e instanceof BreakSignal)) throw e; }
      return r;
    }
    case 'Return': throw new JSReturn(s.arg ? jsEval(s.arg, env) : NIL);
    case 'Break': throw BREAK;
    case 'Continue': throw JS_CONTINUE;
    case 'Try': {
      let r = NIL;
      try { r = jsExec(s.body.body, new Env(env)); }
      catch (e) {
        if (e instanceof JSReturn || e instanceof BreakSignal || e === JS_CONTINUE) throw e;
        if (s.catchBody) { const local = new Env(env); const errVal = e instanceof ALBError ? e.toVal() : vMap(new Map([['type', vStr('RuntimeError')], ['message', vStr(e.message)]])); if (s.catchParam) local.setLocal(s.catchParam, errVal); r = jsExec(s.catchBody.body, local); }
        else throw e;
      }
      finally { if (s.finallyBody) jsExec(s.finallyBody.body, new Env(env)); }
      return r;
    }
  }
  throw new ALBError('SyntaxError', '类JS: unknown statement ' + s.type);
}
// 类JS 入口：解析并执行整段源码，返回最后一个语句的值（顶层 return 也接受）
// 安全预算每次运行重置：循环计数整段累计（嵌套循环共享预算，防 limit² 迭代）
function jsRunSrc(src, env) {
  const prog = new JSParser(jsLex(src)).parseProgram();
  _loopCounter = 0; _jsDepth = 0;
  try { return jsExec(prog.body, env); } catch (e) { if (e instanceof JSReturn) return e.value; throw e; }
}
class ALBInterpreter {
  constructor() { this.env = new Env(); this.output = []; this.dialect = 'Normal'; this._dialectNames = []; registerBuiltins(this.env); this._installPrintCapture(); }
  // 切换方言：清理旧方言绑定 → 设 env.dialect（子环境自动继承）→ 安装新绑定
  setDialect(id) {
    for (const n of this._dialectNames) this.deleteVar(n);
    this._dialectNames = [];
    if (this.dialect !== 'Normal') { registerBuiltins(this.env); this._installPrintCapture(); } // 恢复被方言覆盖的内核内置（如 error）
    this.dialect = id; this.env.dialect = id;
    if (id && id !== 'Normal') this._dialectNames = installDialectBindings(this.env, id);
    return this;
  }
  _installPrintCapture() { const self = this; this.env.setLocal('print', vFn(makeFunc({ name: 'print', isNative: true, native: (a) => { self.output.push(a.map(valStr).join(' ')); return NIL; } }))); this.env.setLocal('prints', vFn(makeFunc({ name: 'prints', isNative: true, native: (a) => { const s = a.map(valStr).join(' '); if (self.output.length) self.output[self.output.length - 1] += s; else self.output.push(s); return NIL; } }))); }
  setVar(name, value) { this.env.setLocal(name, this._toAlb(value)); return this; }
  setConst(name, value) { const val = this._toAlb(value); if (this.env.has(name)) this.env.unsetConst(name); this.env.setLocal(name, val); this.env.consts.add(name); return this; }
  setFunc(name, fn) { if (typeof fn !== 'function') throw new TypeError('setFunc expects a function'); const native = (args) => { const jsArgs = args.map(albToJs); const result = fn(...jsArgs); return this._toAlb(result); }; this.env.setLocal(name, vFn(makeFunc({ name, native, isNative: true }))); return this; }
  getVar(name) { try { return albToJs(this.env.get(name)); } catch { return undefined; } }
  has(name) { return this.env.has(name); }
  deleteVar(name) { this.env.vars.delete(name); this.env.consts.delete(name); return this; }
  // ===== 模块管理（模块表 _modules 全解释器/线程共享） =====
  createModule(name) { name = String(name); if (name && !_modules.has(name)) _modules.set(name, { env: new Env() }); return this; }
  deleteModule(name) { _modules.delete(String(name)); return this; }
  hasModule(name) { return _modules.has(String(name)); }
  getModule(name) { const m = _modules.get(String(name)); if (!m) throw new ALBError('ModuleError', 'Module not found: ' + name); return m; }
  moduleSetFunc(modName, funcName, fnVal) { this.getModule(modName).env.setLocal(funcName, fnVal); return this; }
  moduleGetFunc(modName, funcName) { const v = this.getModule(modName).env.vars.get(funcName); if (!v || v.k !== 'fn') throw new ALBError('ModuleError', 'Function not found in module ' + modName + ': ' + funcName); return v; }
  moduleSet(modName, name, value, isConst) { const m = this.getModule(modName); m.env.setLocal(name, this._toAlb(value)); if (isConst) m.env.consts.add(name); else m.env.consts.delete(name); return this; }
  moduleNames() { return [..._modules.keys()]; }
  useModule(name, prefix) { importModule(String(name), this.env, prefix); return this; } // 积木版导入：把模块绑定复制进本解释器环境（可带前缀）
  // 在指定环境求值整段代码（模块内运行代码用，方言随 env.dialect）
  evalIn(src, env) { this.output = []; if (env.dialect === 'JSLike') return albToJs(jsRunSrc(src, env)); const exprs = new Parser(src).parseAll(); let result = NIL; for (const expr of exprs) result = evalExpr(expr, env); return albToJs(result); }
  parse(src) { return new Parser(src).parseAll(); }
  parseJS(src) { return new JSParser(jsLex(src)).parseProgram(); } // 类JS 语法检查用
  eval(src) { this.output = []; if (this.dialect === 'JSLike') return albToJs(jsRunSrc(src, this.env)); const exprs = new Parser(src).parseAll(); let result = NIL; for (const expr of exprs) result = evalExpr(expr, this.env); return albToJs(result); }
  run(src) { this.output = []; if (this.dialect === 'JSLike') return { result: albToJs(jsRunSrc(src, this.env)), output: this.output.slice() }; const exprs = new Parser(src).parseAll(); let result = NIL; for (const expr of exprs) result = evalExpr(expr, this.env); return { result: albToJs(result), output: this.output.slice() }; }
  runExprs(exprs) { this.output = []; let result = NIL; for (const expr of exprs) result = evalExpr(expr, this.env); return { result: albToJs(result), output: this.output.slice() }; }
  list(...args) { return vList(args.map(a => this._toAlb(a))); }
  map(obj) { if (obj instanceof Map) return vMap(obj); const m = new Map(); for (const [k, v] of Object.entries(obj || {})) m.set(String(k), this._toAlb(v)); return vMap(m); }
  _toAlb(v) { if (isAlbVal(v)) return v; if (v === null || v === undefined) return NIL; if (typeof v === 'number') return vNum(v); if (typeof v === 'string') return vStr(v); if (typeof v === 'boolean') return vNum(v ? 1 : 0); if (typeof v === 'function') { const native = (args) => this._toAlb(v(...args.map(albToJs))); return vFn(makeFunc({ name: v.name || 'js-fn', native, isNative: true })); } if (Array.isArray(v)) return vList(v.map(x => this._toAlb(x))); if (typeof v === 'object') { const m = new Map(); for (const [k, val] of Object.entries(v)) m.set(String(k), this._toAlb(val)); return vMap(m); } return NIL; }
}
a = ALBInterpreter; b = ALBError; c = valStr; d = albToJs; e = jsToAlb; f = Env; g = Parser; h = makeFunc; i = funcCall; j = evalExpr; k = truthy; l = vNum; m = vStr; n = vSym; o = vList; p = vMap; q = vFn; r = NIL; s = registerBuiltins; t = _setLoopLimit;
}
const ALBInterpreter = a;
const ALBError = b;
const ALBInternal = { valStr: c, albToJs: d, jsToAlb: e, Env: f, Parser: g, makeFunc: h, funcCall: i, evalExpr: j, truthy: k, vNum: l, vStr: m, vSym: n, vList: o, vMap: p, vFn: q, NIL: r, registerBuiltins: s, setLoopLimit: t };

// ============================================================================
// 第二部分：Scratch 扩展
// ============================================================================
(function(Scratch) {
  "use strict";
  const { BlockType, ArgumentType, Cast } = Scratch;
  const runtime = Scratch.vm?.runtime ?? Scratch.runtime;

  const EXTENSION_ID = 'lispInterpreter';
  const EXTENSION_PICTURE = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSI2ODkiIGhlaWdodD0iNDA1LjUiIHZpZXdCb3g9IjAsMCw2ODksNDA1LjUiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCB4MT0iMzIwIiB5MT0iLTIxLjc1IiB4Mj0iMzIwIiB5Mj0iMzgxLjc1IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgaWQ9ImNvbG9yLTEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzAwMDAwMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzVhNWE1YSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI0LjUsMjIuNzUpIj48ZyBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiPjxwYXRoIGQ9Ik0tMjMuNSwzODEuNzV2LTQwMy41aDY4N3Y0MDMuNXoiIGZpbGw9InVybCgjY29sb3ItMSkiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyIi8+PGltYWdlIHg9IjcyLjk5MTk2IiB5PSIxMzkuNDc5OCIgdHJhbnNmb3JtPSJzY2FsZSgwLjc5ODMsMC43OTgzKSIgd2lkdGg9IjE3MiIgaGVpZ2h0PSIxNzIiIHhsaW5rOmhyZWY9ImRhdGE6aW1hZ2UvcG5nO2Jhc2U2NCxpVkJPUncwS0dnb0FBQUFOU1VoRVVnQUFBS3dBQUFDc0NBWUFBQURtTVVmWUFBQUtkVWxFUVZSNEFleGRTNmdjUlJUdHEvakJoWXJCblJCZHhBUVJFV0w4Z1VKQUJJa3JKUXFDR3pFb0JuVXJpTDlOd0kwdWpZcElGaElrS29vYUJCSFVqWW1LSUg1QXNwQXNBZ0hGQkVGaU1CclBtZmY2dlhrOWIzcTZxN3U2NjNQa25qbFRNOVZWdDg0OVUxM01lM21lVTR6MzMwV1ltbmdZVE93RkUxK0FpUi9BUWxHTXBjRmg2RSs4RFNaZUFCUDNnQW5ROERHbVlZZGZyV2FNWG9FaERic0xhaEUvZ1ltL3dNVHJZT0lSTUhFN21MZ1dMQlRGV0JyY0NQMkorOERFczJEaVhUQnhCa3h3RnlZZVFKc0ErWXNoRGV0dkZSbzVHd1Y4R3ZaUnFFaWNCQk92Z1lscndBUklFYkVDNXlKM2dyc3c4UmJheEFrd3dic2xnV1ovNGRPdy9XV3BrVEpRb05rUyt6VHMrWmlTK0JwTXZBSW1MZ0VUSUVVR0NseUtOUkw4eG9jNGhEWUI2aDU5R3JaN05ocEJDaXhRb0EvRDNvODVpRC9CeERZd0FWSklnZUltYUVDY0FoTTd3QVNvZmZSaDJQYXo2Z29wNEtoQUY4TStoem1KL1dEaUFqQUJVa2lCR1FVdXhDdkVCMkRpUVRBQmFoNWRETnQ4RnZYTVdvRStGKzlpMkRlUUFQRThtREF3QVZKSWdZVUs4THRiWWg5NkVydkJCR2h4dUJoMjhhanFJUVU4S2RER3NOeE5pWWVRQ3dGU2xBcWNQWHUyYUlLeXY3amdYWmw0R1ZvUVY0RUowUHhvWTlqNW8rZ2RLVENRQWswTXk5L0FJZmliT3NSQXFXbWFUQlE0RCtza3ZnUVRvUG5SeExEenI5WTdtU3N3L1BMckRNdC9EVUM4aWJRSW5qY0lOQldsQXVXNXRXd3Y0cmI5RjQyWDBQdFhZQzNFUVRBQm1vMDZ3ODcyMWl0U1lHUUY2Z3pMOHdUQjM4QWlSazVWMDJlaXdGMVlKOEZ2REFnMFY2UE9zS3U5OUV3S0JLTEFlb2JsVHgySXJjaVJBQ21xQ25ROWkzYTl2cHBQZ20zKzZ3Vml6ZExXTSt5YURtcmtxVUNvcTE3UHNIdVFMQUZTU0lIUkZMZ0ZNeFBYZ1FsUVVheG4yTWtiZXBBQ0lTb3diZGpIa0NCeE1aZ0FLYW9LOUgzMjdIdThhcjRKdEovQkdnaVFkdGlKQ0hxSVI0SHBIZlp4cEUyQUZGSWdHQVcySXhNQ3BCMTJJa0plRDNHdmxqc3MvdzA1c1FWTElVQ0txZ0k2YTFZVkdheTlBVE1SbThDYmFGaXdRZ3JFb1FBTnV4T3BFaURGV0Fwb0IxK29QRDI2azRaZDJGTWRwRUFvQ3RDd055QVpBcVRvU3dFeks4eXNyK0UwVGxGc2hnaWJhVml3SWdVRmNsZ0REY3UvMVVya3NON1dheHo2YkRuMGZLMEZHZStDalpoNkl3MExWa2lCT0JTZ1lma2RMQkZIeG9GbmFXWTZ1L3FwMFFZTXU0R0dCU3VrUUJ3S3lMQno2dFRYV2RMTWJjZnRhLzQ1eTR2MlpSazJpdElweVZJQkdiWlVRaHlGQWpKc0ZHVlNrcVVDTW15cHhESzduaDNONnMrcVp2WHZMMDgvUTY3NXpBeVV5QXN5YkNLRnpHVVpNbXd1bFU1a25UTHN5SVhVOU8wVWtHR1g5WEk5SzVxMU81dWF0ZXUvbko1b1dRRVpkbGtJVVJ3S3lMQngxR25sLzU4UVNicmUwcFJodlVtcmdYMG9JTU02cW1yVzdTeHExdTE2eDdTanYweUc5VlpDRGV4RGdld042L3J0Z0k5aU5Ca3p0bnlicktsTm4rd04yMFlzOVIxZkFSbTJaUTNNZFBac0tWbXYzV1hZWHVYVVlMNFZ5TmF3b1p3RnpkeDI3RkR5OTIzUTZ2alpHcllxUkp1MitvNm5nQXc3bnZhYTJVRUJHZFpCTkYweW5nTFpHZGIxN0dmbWR0WnNXbG96ditNM3pTUDBmdGtaTnZTQ0tMOTZCV1RZZW4yQ2Y5ZjFqaEg4d3VZa0tNT3VFVWFOMEJYSXhyQ3VPNUhac0dkTHMySG5DOTJnMWZ5eU1XeDE0V3JIcVlBTUcyZmRackoydllQTURCVDRDekpzNEFWU2Vtc1ZrR0hYNnJIU010Tlpja1dNZ0o1a1k5aUFORmNxSFJSSTNyQ3hudTNNM0hiNFdOZmIxTVBKRzdhcEVPb1hod0l5YktWT1ptNDdXMlVZTlQwcElNTjZFbGJEK2xFZ1djT21jcFl6MDQ0L2JmMEVERHU5SEQxUFhRRVp0bExoY21jT2hTdnBOVzZXK1RlK0lKS09NbXdraFZLYVN3b2taOWhVZHhZem5XVnAyZVFNeTBVSjZTb2d3NlpiMjhuS1VydmpCRzNZaWVKNmtBSlRDc2l3VTJMb2FmZ0t5TERoMTBnWlRpbVFqR0ZUTzZ0TjFXak5Vek8zYnd0UzBTY1p3NjZwcWhySktwQ3RZYzJXZGlxenNEbFo1emt1YkNURE9tYXJ5N0pYSUhyRHBuSTJhK3RFczZVN1E5dnJZdGNyZXNPMkxaajZ4NjJBREJ0My9iTExYb2JOcnVSeEx6aGF3N3FleGN6Y3puNmhsdGtzcmZVczBybDN3eTZhVU85TGdTNEt5TEJkMUl2NFd0YzcxTmhMbG1ISHJvRG1iNlZBZElaMTNSbk0wajdybWFXOXZ0TFYwUm0yVEZ5Y3B3SXliSjUxWDFtMTZ4MXJaWUNCbjdRdzdNQ1phVG9wc0k0Q3lSdldMSSt6M1RxMVRmS2w1QTJiWk5VeVhsUTBobzN0ckRXV3A4emM3aWl4NkJ1TlljY3lnT1lOUzRGa0RXdm10dE9FVlI1bFUxVmdZdGpxaTJwTGdWQVZDTjZ3c1p5dFFpdXdXWnAzbU9BTkc1b1JsTSs0Q3NpdzQrb2YzT3loMzlGazJPQXNvNFRxRkFqV3NLNmZkTE0wejI1MVJheDd6eXdxUGVxV01ua3ZXTU5Pc3RPREZLZ29JTU5XQkZGelNRSFhPOXpTMWY0ZVpWaC8ybXBrRHdvRVoxalhUN1paV21jMUQ3Vk9Zc2pnREp1RXFscUVOd1ZrV0cvU2hqV3dtZHNkeVBXT043UDZubDZRWVhzU1VzTU1vMEQwaGpWejJ6bUdrVmV6OUsxQTlJYnRXeENORjdZQ3dSZzJ0TE5TMkdWeno4N003WTRVU24yQ01heDdDWFJsVGdwRWExZ3p0NTBpcCtJT3ROWkJwNG5Xc0lPcXBNbUNVV0IwdzRaeU5ncW1JZ01sWWhibkhXcDB3dzVVSDAyVGlBSXliQ0tGSEdvWlk5OFJaZGloS3ExNWVsRmdOTU82ZmxMTjRqeDc5Vkl0RDRPWTFlanBZYjZ1UTQ1bTJLNko2L284RlpCaDg2eDc1MVc3M2lHN1RpekRkbFZRMXcrcUFBMTdBak1TSVAvaCtzazBpK3VzNVYvSjdHWTRqUldmcG1IQkNpa1Fod0kwN0s5SWxRQ0ZHK1hPbkN2M1hKbVo0Y3pjN21CbFBXWUc3UCtGNHhqeU9BMExWa2lCT0JTZ1lYOUJxZ1JJSVFXQ1ZlQVlNanRHdzRJVlVpQU9CV2pZNzVFcUFWTGtyb0NaMjFsMkFOMk9ZbzZqTkN4WUlRWGlVSUNHL1JpcEVwUHZ1ZkJjRWJNQzZlWitBRXM3UU1PQ0ZWSWdEZ1dtRGZzVlVpWkFpdHdWTUF2bUxIc1N0U0NPZ0k5TUd4WnRoUlFJVzRGcHc3NkVWQW1RdnpCYit1U2FpYzJhYStDdklzR1BmQmdaRXFDaW1EYnM1QVU5U0lHUUZaZzI3SWRJbFBnTlRJQVVBU2t3U2lwbVZwZ3Roc2ZrOW1Kc0FsUm9oNTJvb0lkb0ZKamVZY3VrbjhRVEFxU1FBcU1wTVBsV0FMTy92d3lRZHRpSkNIcUlSNEgxZHRqOVNKODRCQ1pBQ2lrd3VBSlBZRVlDdEJyckdYYjFYVDJUQW9FcFVHZlkyNUFyOFRlWUFDbThLS0JCcHhYNERnM2lFekFCV28wNnc2NzIwak1wRUlnQ2RZWTlneHlKZThIRXYyQUNwSkFDdlN2d08wWWt0b0lKMEd6VUdYYTJ0MTZSQWlNcjBNU3dCNUVqc1J0TWdCUlNvRGNGL3NGSXhIWXdBWm9mVFF3Ny8ycTlJd1VHVnFDTllWOUZic1RUWU9JL01BRlN6RkZBTDg5WGdMc3FzUXRkaUIvQkJHaCt0REhzL0ZIMGpoUVlTQUVYdys1QmJzU3RZT0lQTUFGU1NJR0ZDdkNiQU9KNjlDVDJnUW5RNG5BeDdPSlIxVU1LZUZLZ2kySDVXK0RFQnVSRzhEbUJwa0lLekNqd0xWNGhMZ2NUUDRNSlVQUG9ZdGptczZpbkZPaEpnVDROZXpOeUl1NEFFK1h2TTZLWllHaEppeFRnMzJzajdrUkhZaHVZQUxsSG40WjF6MEpYU29HR0N2Z3c3R2VZbTdnYVRPd0VFNStEaVZOZ0FxUklRQUgrOVhhQ1B3MGw3c2FhaUMxZzRsTXdBZW9lUGd6YlBTdU5JQVhtS0RDRVlkL0IzQVIvVGt4Y2hEYkJUeUh4SXRyRWUyRGlHekRCbjNvSVJUR1dCcXdCOFJIcVFmQ25uTVJUYUJOWGdvbkx3TVFPTU1HLzAwYWcyWDhNWWRqK3M5YUkyU3J3UHdBQUFQLy9EZFlBQndBQUFBWkpSRUZVQXdDYTkvYVFadjNhaEFBQUFBQkpSVTVFcmtKZ2dnPT0iIGZpbGw9Im5vbmUiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48dGV4dCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMTMuMjM0MTYsMTY2LjI0OTUxKSBzY2FsZSgxLjUxNDIzLDEuNTE0MjMpIiBmb250LXNpemU9IjQwIiB4bWw6c3BhY2U9InByZXNlcnZlIiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZm9udC1mYW1pbHk9IlNlcmlmIiBmb250LXdlaWdodD0ibm9ybWFsIiB0ZXh0LWFuY2hvcj0ic3RhcnQiPjx0c3BhbiB4PSIwIiBkeT0iMCI+TGlzcCDop6Pph4rlmag8L3RzcGFuPjwvdGV4dD48dGV4dCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMTEuNDgzMjEsMTk1LjM4NzQzKSBzY2FsZSgwLjU3MzIzLDAuNTczMjMpIiBmb250LXNpemU9IjQwIiB4bWw6c3BhY2U9InByZXNlcnZlIiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZm9udC1mYW1pbHk9IlNlcmlmIiBmb250LXdlaWdodD0ibm9ybWFsIiB0ZXh0LWFuY2hvcj0ic3RhcnQiPjx0c3BhbiB4PSIwIiBkeT0iMCI+6auY5pWI55qE5qih57uE5byA5Y+R77yM5pSv5oyB6auY57qn5a+56LGh5LiO5Ye95pWwPC90c3Bhbj48L3RleHQ+PC9nPjwvZz48L3N2Zz4=";
  const EXTENSION_ICON = "data:image/png;base64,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";
  const THREAD_ICON = [
    "data:image/png;base64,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",
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIgAAACICAYAAAA8uqNSAAAQAElEQVR4AeydB5wsRRGH91CCoBgAc8KEiBjAAGJADGAWQQQVUQQJgqRnAInPgIqC+DChYo4oURQJEkSUDIqAYEJQEAUkR3l+390u7/ZuZ3a7p3t3b2fvV/+b0N3V1dW1PR1qehZr1PvP8t8XFZSB4PqSCqpr6c+h4P8AV3bBVYR/D2hEHOpFdTUQy/3shQsXPhw8rAsejkm8FDwb1I5UVO0KTYGXwCgmOPZKDyTisqB2VFcDWWxiYmJhQG3fh7iCQ72orgZSr1quUNqxgVRQXh2Sjg2koJbHt6c0MDaQKT2M/xdoYGwgBYoZ357SwNhApvQw/l+ggbGBFChmfHtKA3U1kFsDJ8rUllPyHmuFuhjIEtTqG8C24CCwD+iZMCbTf5YEe4HtwXpgeTDyNIoGYsW9gJrbCRwCXJTz1/9dzhdQ2e8Fe3IeRKR5BdgbfI6EPwbnA3l/hePWYA0wcjTLQOZoCR+K3K8BPwSngeOoyP3Bu8BqYAWwDEhSXvjI61Ec5b0F+X0BHAcuBPuDF4OHgDlPSRTWRQtP6xIeG2yz/xISfwucC46mwjYCK4FluO4bkd8EeABYBewETiHz88CnwIqgH3omm/SUW/BNEPkssBtIRcq8OcwuoCJOBpsCf80hq7Mkz0vI9FjwfnL5MzgbvBFo1ByS0Nvh8lPwapCNVHYu5pvB+NsoaWnwMc7t4HGoRAtIfRv8vgaeyvnQE3Lauuh7cjjC6qC0K8eqhrIHPL4Fbx+rR3H+OpCFchmIPX0r8d4lcgqzNyX4BIihb5DodnhsB6oqF1aDIWRfHnyc3G8CHwEx9A14zAeTLSZHdXwkjDQWDmkph4F8ABHtICo4p21kmMPFtpslFxrUjShhM7BkSbw5FURZdFjaHaFtUfwx9erO6I/Olpmkiwh+GsvR3EluJKkNxL7GxxC4Y4G5b0FUiHMRlKeQ7LtcQ/wPggcUxprjAZTtkRThQGCHdnWOZfRF4tv36hiHMHWrkSR93KQ0EJ+t+yBoR+NolYpw89yGa4eGHNpItz6bS5+vK7SFDPoiU/7owz7K02H/G3AAWBrMJOdvnGuZeb/tWl7cOAK8CSQhKysFo11g4nOx1DiIM0kUxHy34kIjMY3XTm5dRtjrgfcIrg9R5sXBjpTYIfIzOErq4bPc386LXkBcdfkj4r4ZVCaZVWXipFDhY6WIebMgGsn3ifMZ4JDVCS9O+0sTExN3gzvBreAWcAe4p79STOWGXp7D2a/A5Iwt1ztwHkSksf/nLHLL0ILST4+cwkCeC0MtnUMYUZDFwIZgR7B4WOqw2FY4sOKv5Hge+A44ENisfwhulmM5jo8Gdvb2J2wynOPR4ExwDbgLZDUedLEs2B64foQ4UbQUqZ4JKlEKA/HX363TWUnI2MRU5O3gLPBBeDwJqLTHcFwNbAps0nfmaBl+x/F28F9wInCSqxX+eq6fDx4GHGavDM/54GxwB/eGipBJj33nnb5dVbAUBqIMOyKUSvZ8oECOm8DB4AkIcj/wPOCU9185pqJLYWQF2OosRV4azPEc7+T+MJBG73xLZVlSGYiCzENBzlt43neQ90XgVWTsSMi+TUqDgG0pXULoK8GSyLAu6GfeZLuIyPvrXIXMNRG9mFIaiLnsioDzPekXyO8U4KLdquR5LBg0uar7JGR6HnB+o2/ykJ8joMK5khhBuhtIONe9EDTIISc8i0aDPC4FGzQajXXAqSBrxxH+IaQsLlKugYxrgT+FJI6JSx6nk25tkJRyGIgC7o3AWYwEvteD95CJM4+HcbQyOAwl2Sex4lZF5k+DG3NICd/fwnctkJxyGYiC2ss/xpMUQAkLgSuXGoZeXDen4NsnHo6OHBWtSRnOBY4ykmQNrzNhtCbIQjkNxF+2Hl6VBUcJDiVVsPMCA+sAVi5Io3ERPDRw51dsXbiMp6ZeXPSLZ9IlZU4DcU3hHV3y7xqMEmwpViHiUAyjkSMF6S+7HmX7TxVmTKS5wp20UzpTnpwGsjMFePnMDEOuUeAFxHd2U68sTkeKTqI0j6CMzqlwGk1vIeV7QRbKZSCuAXy4isQoTjc9PcUrN8VV5Mic9m74r0RZo38A/Ahd5nci0EcX7NJSDgNxoupYBHdaO0paFObSt3Mbdu6ieORPlDQH502qGImP868llajJLIeBHIxxPKLJP/iAcfyaRL6YdCvHOpFGEv24QecuzOmTk1RnqQ3Ezd703o4SEuPwsaKXdpb5giih+ptoFXRwcYUsdQ53QbECi/akqQ1En0l71u259HCFYm4hmmspdTUOit+wT7Ihurjei1DQitgf0VkoNGlh/JQGoq/p4wtzKglAIf8j2FXXSsM+eIwCOVeyCzqJ6pxjJDpwJeuwpjSQ3RBOCw6qJBThrKJNo4oJSjvCkV2RreLL8SV0k6RukzBBmHkYhxvOchpMOupkWbcJlmS4EmzBjyf2R2MLYotcuUTJDCRGEhTgM9fpc6flY1iMepoN0FHwaI4fqy25Xn56v1XSUYSBzMpvawQK7jlTcB8tH4Xb5WBMnTWgI9LBnYO63nXrcNE1YlmEFAbiK5VleRSFXUbAvmBM5RrYhx/Tv8qjzA7lR2vd2opEOZS3OMqkdR5zXANBYluP/cgwqqdOujqRTtSx/qV62fkaRbS+qhqIFhqTuZ0vP7ERk7aOaQ6hFbk2tOD8eJ2T0qM/NOm98asYyP3hEvuMcxee4M4X+dWVdHmwvxZT/heRKLqeoxOS6fpYaHB6fgl/J63vj3IYU4AGfJVDQwlIMhn1wfyPdgcIrmAyk1ypnedJBA4lzXVgTGEasMUNXrFt/og3CstqUexYA3ksLIL3HqP18BfwedKOIvWjTDqDOz0Qmped1dA0k/FjDcQtlWKGT77SOJd9SieVNsB/jmjc0jNUBDf10/MsNF0j1kDeGpzTVALXXKbOxv9jNRDzmPHHvGFMhjEG4rzHs0Iz4/Gid9h4tTZUcbPjfxJdxixNBNeZWccYiLvhxCzMuTOxe3KZ7xjxGvCHFjwnQnZud8UhjGIMZFV6xjGLQA5txzOnYfVTFNsdnYvCiu5bZy8rCiy6H2MgeqwX8Su7/4uywAGGOeHneyrO7LoxrRvB/QB53gceBYaRTuAxEzqasa6dNAsqj4mCEhB5JRBEFMZnphNkQekyR9YwNIq/kc9+tIqbgNeA1wJ7/M72+kt1S4uBbI2FXEXkxwR0lSgKn3WfMlnXvkYyK6zshonKwjuFuUXT9Pu9nDsx5rOzl7j9iGM/6mKUplEsx9E9vdry9R54EHAtw5ejg5XbxjDthd7vMfpcMVSMUANx7y7fdAvN5w8ksBXhMHByC6pzqPieDZ24KtbHj+/qDLwATQGcE2me9nwIfh1FA7Hwuvx9lWzclrII+jm6m6GTLkQNoiuIHWPxJEtKDtEvpMLtsAUxJo0/DLebiO2DBeXXQ+Sre4jTFoUyuCmx/auiOm7dt64t65M1EHc13oPE7wbblGArwnw5py3THi/c4KXHqNmiOVl0BGXwzb+oTEjrN2DcFTEqfeJE18TwowxvAWX1bJh1vT78t9VA/M6JPoxcZ6PQHncOQVw7quQ80xTKx4xv/jUvR/pwrQaS2zjU4L/9N2Dswi/HVqSSGPCwQ+sOh5X4JEjsCCsBm3IWGkh5jDShvm+bhlMcFw0jRevRyt3WqHU+qGPU23ehwvbLQPRlCJUtZXzfEbGTmYqn+69qdKX8RiEwu4EwSWb/I3s+XSrjQYSnrFAfy4OeZe2LTrNnwjNbZQ56DsQXwzVU7CQZDUO/KllhihhlN5BmxrooNk8HcnBDGr3ZUmXuouOgH5u+8J6qPIV8+mUgg+7UWaF+OrVQEYEBfwmMnyO6rzTk4NvGUwNJ3fS2ZdC8WLl5HOTh4/SHKv/q4KG+gr26MhQ85aisSLwJDeTGZqGLIo3K/d9TkBRzBy4bOCUNu4GS8zG5BVhOA/kOubwfI3Gr6H05FuEThLmtNNGDKdqrOjin4gQ+ZvwSw23FUcpDKL8tkF+SkFd55PyhrisF50IZvgSK6rh1X7dGW8kDNBB/EW5S607GfrWyCG6Q9imYd1VOB6ntg6QcZnbIoqdbvgT9RMoQbCSk0Ti2IZdh+KIEYjSC3T4pg6M5y1BUx637foFrCzK5XAPh2DO5yZxK7jlBM6IGMuiRTFOUxlWcaCT6qHDanVDsDcR6G3CPeA5DQTGLjsF1F2ogOh2LUA2tQIJhMRBEmTSS1aj4Q8F1YNY8Dff8eIAfOfTjPL6DnGTfeTNPAP06gl0WyDd4L5ZQAyGPRrDrIJNlPl6WN/EQQWX5SqL+MG4a5yfF/AbN+RjHkcjpOzwv5Ki/6rC97OWuTEEfgaRMjr6CO+kxBhK7j6fKRt9DR267aSvhJ8X0t7W1cK/XPZC0r1+MIr9eaV1+dKGjGFvJn/WaQStejIH4JaVW+pCjH/q1JQlJM47bWQN+TLFzSPFdBxfBHewYA7mE5iq4s4Pcflk75YoqLGtJ1lnwCAZNOYLhEEZmFpai0fDZrRNyUDqaRF8zsHMVlG6kIqcpzHboMvTxYs5RSw0xBuL7GDq+mmko/NZcaJpx/HYNbNZ+2f2KFt85nMO7x5wdI8ZA5HIGmdor9jwEvpA0aD+KEHmHLa5DWzvRoXI5MRi1nWasgfg2WvCKJk2jXuGOEEILOI4/pYEt0aH+NVNXvf93v1VHMb2naMaMNRCHhr6M3WQTdKj8Hbug3EYrsssdMSUKHr20Mok1ENO7yOcxFO5T4RcJQtPVPf7qtB7Bj2e6AjpK/SRWeVUM5EIyD/6MFoX0ObpLrMA1TWc9fTey7H5X171ZopKbcVRCEjmaid0B2A8HvQIeY+pNA8/gh+Usb2+xm7H4ATt6qbRpYBUDUQx3AO7um2nMaaCwriO4/8a0u+PTAg34wcLY1sOBhC+dF7DufruqgZjDgf6LgDsFRG/wGpHfXE3i3FGwyyath9MQW1Jop9g5xFEKA9kNYewIBUlAK+JwbXcSxfg1kKwWpNfYrk1dhRZYv5cLQhPNjJ/CQOTpJ7Q8BoGCu6YwTE44QfL3IfIP0VHs7kZu5xGzh0hbsVIZyPtoRfS6amPe44X7d7qQ12P02kTblpJGuUhQF/8kbeyjn6SLKJWByDHqI3z8QpRBBx1nWeUzRqPhXJGb9cQsyjX4c0mjZ5dK4heSlVMYGBiwPZYb4wbQwEj0NjuK/FLKA7s5Sz5afJ84uADUgXNTpwUnLEiQukJ8fSJqzh8jWQsZ9exKLRNsh5U6ynU6unhKx5AuNzEORy5J17pSV4aPGb8m1aUonYNRzPaEfBqklguWc4JORAdrVpDU9bFgv9Oy/HJUxAZYcmyH1ceNTsK+p5NDtjJdDDrsyxjHOrFCoHM3lNk4Nn1RuhyV4B6eGyGwzV1RvqX3UdSORPgcqAtpHE6IRZW3qevNSVxpUoz0syiHgZjJCfyL8mAiXYsc5vn6X+t6VI8nks+10AAABfNJREFU8IOINo6mUnxX2MdL8zLdIZeB2FHdCst2LSBKWpQ2AfxVnAwD1yM4jBTpo3s+ZQzeYH+6FtCx/sHOSE+/new8l4EooN+G+RAF0Fi8jgIKdNtJO77DsoFtVDlmJHIbzUspW+y+s5Ps0K2uhJ/kovKMKTw6Uk4DMcM1UULlPODxOJj5Po59k7n+bo27GLuhbwoPf19nfR26yUaVK69Esq0J2wF0oPBbGImORn6BwV2bnx/OYeAplPmPlMNdjJPsDgQvFzw3oGQHgSyUy0DsYB5EAZLyh5/9EucJfok2fO46A8vpUJMtxUlIeCryR02AkbaQ4KmO3dIhyxbhMi/MPDLAlmMBgseuI3TNFt5Lg48Q0feEdV8cxk6sX5WYlBFZ1wa2gIicnuBtPdpa+22bpBnIOCVDHVQ+3xQ4Jd+OvMhneeDMq2/fuz12tkroKEDnm0/l9veBndDdke+BnGcn8rF19ds26iFZfikN5F1I5YRPSp6w7E4o56Fgb2L6/qkLVS/lvN+d2VeTp8NWP1S0MfLYgeRWf4l81YM7EyTJOFVlbopghwA7TUkEi2FC/vcFawH7KPrKngMff1VRK6OkLSNfQfA7O24RcSd5HgMqDVvLMgsJQ475xN8XVKYUBuKnuqI8yipLX8IAJS0OVgM+l/WNcM5AFzzfK15AUvcDsZLLOrr6qBjuUPKjpDkeuKebLdUV8N4TPAvohE3QUNEHkEZwiKcUBqLvY9QaABM994DDgL/0+FJ0SUkF+nxeiqOvD+hMo7P0MSTTd8IttfSpdbGrBRcbbYEsm+EuG+xG+peDRwM7yTlaS0SaInRyMgje8GUq9eR/X3mI3ZVykoH/UhiI20HsQGHukmGvIL4FcNXWCnsx1/uBO3pNXyUeFazB+DhakvMlwDLADxi2sCzX9wOGiftwntUgWuVBB+6L5m6Dzm9swrWPi1ZwyNFVcftjIWlmxU1hIDLV8XgnCtNTS0I8jcPRh02gL2D5a/X8lYTZhMuzVqDcbprnbLFL/vYffCz6DvRehPl461kfxHfIW+mFqVZmqQxEfgqkR1mpkSB8yzjci9N00+Es6eOJ81Vgn2F62MieU1Z/JP5AfGf5jA4F3YM49qU6BC26RRyNbB53krlKpDQQ5GooWGFLQgFcuLOgnYzD9MI4zqesQ/xTgAbl/ZGDZQO+NedO1LaoZV8G3ZW4hbOlhOl/sydK8rHNIQ2lNhCl0jdhGwRu65NwbQEcoztFbrxu8GPGaxNpY9K6Hwmno0GUx865jxM3GH47pXL/Dg5daWfSOgJri8g9deuQO+hR1Mak4CKHgZjVIfx7G4JPNxK3+nbqmaAg+jGxV4SXLYrealzOTaIMPgI0fD/q7GfSYsrjO0j3thLyRBvuG6KBcJqWchmIUh7KvzdSgJuBw8p7C8X9GHLBayV4rQ1+Dkr7OjEZ5EqDrHeBH8HfCTsXGx0+cxlN8+B3APDbuRqHPiHRzMoS5jQQ83UcbzPqY8frIoTcP4XITms/GAW9B1wE7Ldwe7gIudxDZTukcsLN4byjEi6T0M5wcaIvm3HAv5HbQMwj17DVobHDazeVXZnK2BxoLH2ZS7FgM0H+tpbncpwPViFc2RzdORHHZXJy9JOc6XSG/TCQ6fnlONdQfJY73a9Tjn2VramgI4AG43xC8nzhfSe4Hrix8Dc56pNhp3p1MnNFVTfJslEJ0YafRsFApmvZX6rTy1/m5vrA4eN6VN6WYAFwWv9MjsE+nKS5AbjR/+EcHY1pEOuSh3t3vJOjroRZlwzIo+80agYyU4H2TRxOuhWCOxo5fW0rozvAzLiF1xiEfPzAjnuUvomIjhgcqcmby9GlUTeQoprz0ePcQVH4zPs+66+eebMO13U1kBhnomF0a8xuo3U1kOyKTZXBoPmMDWTQNTDk+Y8NZMgraNDijQ1k0DUw5PmPDWTIK2jQ4o0NZNA1MOT5jw1kyCto0OLV1UB8jyXECdmZVNd8Bl1ffc9/aA0ksybudvq8Cc/L4IyrHl8is1jDx/7/AAAA///qt3+GAAAABklEQVQDAMMKOB4ynS7IAAAAAElFTkSuQmCC"
  ]


  // ========== 翻译 ==========
  const zh = {
    'ext.name': 'Lisp解释器',
    'button.docs': '文档',
    'category.run': '运行',
    'category.config': '配置',
    'block.defineFunc': '定义 [FUNC] 参数 [PARAMS] 线程 [THREAD]',
    'block.registerFunc': '注册函数 [FUNC] 参数 [PARAMS] [RETURN]',
    'block.registerCode': '注册函数 [FUNC] 参数 [PARAMS] 代码 [CODE]',
    'block.setFuncLazy': '设置函数 [FUNC] 调用时参数返回代码文本而不计算（类似宏）[ENABLE]',
    'block.runCode': '运行 [CODE] 附带变量 [VARS] 线程 [THREAD] [ASYNC]',
    'block.runFile': '运行文件 [FILE] 附带变量 [VARS] 线程 [THREAD] [ASYNC]',
    'block.fileContent': '获取文件 [FILE] 的内容',
    'file.noAlbFile': '📁 没有解释器文件',
    'file.noFile': '📁 没有文件',
    'block.isThreadRunning': '线程 [THREAD] 正在运行?',
    'block.funcResult': '函数 [FUNC] 的返回值',
    'block.threadResult': '线程 [THREAD] 的返回值',
    'block.threadVars': '线程 [THREAD] 的所有变量',
    'block.threadFuncs': '线程 [THREAD] 的所有函数',
    'block.evalExpr': '表达式 [EXPR] 附带变量 [VARS] 线程 [THREAD]',
    'block.createThread': '创建线程',
    'block.checkCode': '代码 [CODE] [MODE] 是否出现问题?',
    'block.setErrorMode': '设置运行时报错 [MODE]',
    'block.setLoopLimit': '设置循环 [TIMES] 次溢出',
    'block.returnExpr': '返回值 [VALUE]',
    'label.basic': '基础',
    'label.advanced': '高级',
    'block.returnList': '列表 [LIST]',
    'block.returnMap': '字典 [MAP]',
    'block.returnVector': '向量 [VECTOR]',
    'block.makeNum': '数字 [N]',
    'block.makeStr': '字符串 [S]',
    'block.makeSym': '符号 [SYM]',
    'block.makeLambda': '函数 参数 [PARAMS] 代码 [BODY]',
    'block.makeStruct': '结构体 [TYPE] 字段 [FIELDS]',
    'block.makeNil': '空值',
    'label.interpreter': '解释器',
    'block.setInterpreter': '设置解释器为 [TYPE] 线程 [THREAD]',
    'block.getInterpreterId': '获取当前解释器ID 线程 [THREAD]',
    'label.modules': '模块',
    'block.createModule': '创建模块 [NAME]',
    'block.copyFuncToModule': '拷贝函数 [FUNC] 到模块 [MODULE]',
    'block.copyModuleFunc': '拷贝模块 [SRC] 的函数 [FUNC] 到模块 [DST]',
    'block.moduleVar': '模块 [MODULE] 创建 [KIND] [NAME] 值为 [VALUE]',
    'block.deleteModule': '删除模块 [NAME]',
    'block.runModuleCode': '在模块 [NAME] 运行代码 [CODE]',
    'block.registerModule': '注册模块 [NAME] 前缀 [PREFIX]',
    'block.allModules': '所有模块',
    'block.moduleFuncs': '模块 [NAME] 的所有函数',
    'block.moduleFuncLazy': '设置模块 [MODULE] 的函数 [FUNC] 调用时参数返回代码文本而不计算（类似宏）[ENABLE]',
    'menu.moduleVar.var': '变量',
    'menu.moduleVar.const': '常量',
    'label.moduleArg': '到模块',
    'label.tools': '工具',
    'block.makeList': '创建列表',
    'block.makeMap': '创建字典',
    'menu.checkMode.syntax': '语法',
    'menu.checkMode.runtime': '实际运行',
    'menu.interpreter.jslike': '类JS',
    'menu.errorMode.report': '报错并推出',
    'menu.errorMode.silent': '不报错',
    'menu.async.sync': '等待完成',
    'menu.async.async': '直接运行',
    'menu.return.yes': '有返回值',
    'menu.return.no': '无返回值',
    'menu.lazy.yes': '是',
    'menu.lazy.no': '否',
  };
  const en = {
    'ext.name': 'Lisp Interpreter',
    'button.docs': 'Documentation',
    'category.run': 'Run',
    'category.config': 'Config',
    'block.defineFunc': 'define [FUNC] params [PARAMS] thread [THREAD]',
    'block.registerFunc': 'register [FUNC] params [PARAMS] [RETURN]',
    'block.registerCode': 'register [FUNC] params [PARAMS] code [CODE]',
    'block.setFuncLazy': 'set function [FUNC] args as unevaluated code text (macro-like) [ENABLE]',
    'block.runCode': 'run [CODE] with vars [VARS] thread [THREAD] [ASYNC]',
    'block.runFile': 'run file [FILE] with vars [VARS] thread [THREAD] [ASYNC]',
    'block.fileContent': 'content of file [FILE]',
    'file.noAlbFile': '📁 No interpreter files',
    'file.noFile': '📁 No files',
    'block.isThreadRunning': 'thread [THREAD] running?',
    'block.funcResult': 'return value of [FUNC]',
    'block.threadResult': 'return value of thread [THREAD]',
    'block.threadVars': 'all variables of thread [THREAD]',
    'block.threadFuncs': 'all functions of thread [THREAD]',
    'block.evalExpr': 'expression [EXPR] with vars [VARS] thread [THREAD]',
    'block.createThread': 'create thread',
    'block.checkCode': 'code [CODE] [MODE] has problem?',
    'block.setErrorMode': 'set runtime error [MODE]',
    'block.setLoopLimit': 'set loop [TIMES] overflow',
    'block.returnExpr': 'return [VALUE]',
    'label.basic': 'Basic',
    'label.advanced': 'Advanced',
    'block.returnList': 'list [LIST]',
    'block.returnMap': 'map [MAP]',
    'block.returnVector': 'vector [VECTOR]',
    'block.makeNum': 'number [N]',
    'block.makeStr': 'string [S]',
    'block.makeSym': 'symbol [SYM]',
    'block.makeLambda': 'lambda params [PARAMS] body [BODY]',
    'block.makeStruct': 'struct [TYPE] fields [FIELDS]',
    'block.makeNil': 'nil',
    'label.interpreter': 'Interpreter',
    'block.setInterpreter': 'set interpreter to [TYPE] thread [THREAD]',
    'block.getInterpreterId': 'current interpreter ID thread [THREAD]',
    'label.modules': 'Modules',
    'block.createModule': 'create module [NAME]',
    'block.copyFuncToModule': 'copy function [FUNC] to module [MODULE]',
    'block.copyModuleFunc': 'copy function [FUNC] from module [SRC] to module [DST]',
    'block.moduleVar': 'module [MODULE] create [KIND] [NAME] with value [VALUE]',
    'block.deleteModule': 'delete module [NAME]',
    'block.runModuleCode': 'run code [CODE] in module [NAME]',
    'block.registerModule': 'register module [NAME] with prefix [PREFIX]',
    'block.allModules': 'all modules',
    'block.moduleFuncs': 'all functions in module [NAME]',
    'block.moduleFuncLazy': 'set function [FUNC] in module [MODULE] args as unevaluated code text (macro-like) [ENABLE]',
    'menu.moduleVar.var': 'variable',
    'menu.moduleVar.const': 'constant',
    'label.moduleArg': 'to module',
    'label.tools': 'Tools',
    'block.makeList': 'create list',
    'block.makeMap': 'create map',
    'menu.checkMode.syntax': 'syntax',
    'menu.checkMode.runtime': 'runtime',
    'menu.interpreter.jslike': 'JS-like',
    'menu.errorMode.report': 'report and exit',
    'menu.errorMode.silent': 'silent',
    'menu.async.sync': 'wait',
    'menu.async.async': 'async',
    'menu.return.yes': 'return value',
    'menu.return.no': 'no return value',
    'menu.lazy.yes': 'yes',
    'menu.lazy.no': 'no',
  };
  const locale = Scratch.translate ? (Scratch.translate.getLocale?.() || 'zh-cn') : 'zh-cn';
  const messages = locale.startsWith('zh') ? zh : en;
  const translate = (key) => messages[key] || key;

  // ========== 状态 ==========
  let _errorMode = 'report'; // 'report' 或 'silent'
  let _definedFunctions = {};
  const _moduleFuncs = new Map(); // 注册到模块的函数名 → 模块名：帽子预注册跳过这些；deleteModule 时同步清理标记
  let _debugMode = 0; // 调试日志开关（排查完可改 false）

  // 支持的方言菜单项（Scheme/Racket/CommonLisp 走兼容层；JSLike 为 JS 子集语法前端，菜单显示「类JS」）
  const INTERPRETER_TYPES = ['Normal', 'Scheme', 'Racket', 'CommonLisp', 'JSLike'];

  // 各方言对应的 Gandi 文件类型（runtimeFormat 即后缀；类JS 用 .aljs 避免与 JavaScript 工具箱的 .js 冲突）
  const FILE_FORMATS = [
    { dialect: 'Normal', format: 'alb', exts: ['.alb'], name: 'ALB' },
    { dialect: 'Scheme', format: 'scm', exts: ['.scm'], name: 'Scheme' },
    { dialect: 'Racket', format: 'rkt', exts: ['.rkt'], name: 'Racket' },
    { dialect: 'CommonLisp', format: 'lisp', exts: ['.lisp', '.cl'], name: 'Common Lisp' },
    { dialect: 'JSLike', format: 'aljs', exts: ['.aljs'], name: 'ALB JS' },
  ];

  // ========== 创建 ALB 解释器 ==========
  function createInterpreter() {
    return new ALBInterpreter();
  }

  // 将变量注入解释器（JSON 文本、已是对象、SafeObject 均可，经 _safeParse 统一处理）
  function injectVars(alb, varsRaw) {
    try {
      const obj = _safeParse(varsRaw);
      if (obj && typeof obj === 'object') {
        for (const [key, val] of Object.entries(obj)) {
          alb.setVar(key, val);
        }
      }
    } catch (e) {
      // varsRaw 不是有效 JSON，忽略
    }
  }

  // HTML 预览：把 JS 值（ALB 转换后）递归渲染成深色行样式
  function _buildValueDOM(v) {
    const box = document.createElement('div');
    const emptyTip = () => { box.textContent = '（空）'; box.style.cssText = 'color:#777;font-style:italic;padding:4px'; return box; };
    const makeRow = (label, labelColor) => {
      const row = document.createElement('div');
      row.style.cssText = 'margin:3px 0;display:flex;align-items:flex-start;gap:6px';
      const key = document.createElement('span');
      key.style.cssText = 'color:' + labelColor + ';font-size:10px;min-width:16px;text-align:right;flex-shrink:0;word-break:break-all;padding:5px 8px;background:#2d2d2d;border-radius:5px;border:1px solid #3a3a3a';
      key.textContent = label;
      const val = document.createElement('div');
      val.style.cssText = 'flex:1;min-width:0;padding:5px 8px;background:#2d2d2d;border-radius:5px;border:1px solid #3a3a3a;font-size:11px';
      row.appendChild(key);
      row.appendChild(val);
      box.appendChild(row);
      return val;
    };
    if (Array.isArray(v)) {
      if (!v.length) return emptyTip();
      v.forEach((item, i) => makeRow(String(i), '#888').appendChild(_buildValueDOM(item)));
      return box;
    }
    if (v !== null && typeof v === 'object') {
      const keys = Object.keys(v);
      if (!keys.length) return emptyTip();
      keys.forEach(k => makeRow(k, '#64b5f6').appendChild(_buildValueDOM(v[k])));
      return box;
    }
    const span = document.createElement('span');
    span.style.wordBreak = 'break-all';
    if (v === null || v === undefined) { span.textContent = 'null'; span.style.color = '#777'; }
    else if (typeof v === 'number') { span.textContent = String(v); span.style.color = '#ff9800'; }
    else { span.textContent = String(v); span.style.color = '#4caf50'; }
    box.appendChild(span);
    return box;
  }

  // ALB 值 → 可展示 JS 值（albToJs 不支持 fn/struct，特殊处理）
  function _albDisplayJs(v) {
    if (v && typeof v === 'object' && typeof v.k === 'string') {
      if (v.k === 'fn') return '<fn:' + ((v.fn && v.fn.name) || 'anon') + '>';
      if (v.k === 'struct') {
        const o = {};
        for (const [k, val] of v.fields) o[k] = _albDisplayJs(val);
        return { [v.stype]: o };
      }
      return ALBInternal.albToJs(v);
    }
    return v;
  }

  // ALB 值包装器 —— 继承 String，Scratch 视为字符串（可存入作品），真实 ALB 对象藏在 .value
  // 与更好的弹窗 _PanelWrapper / moreDataTypes SafeObject 同一思路；点击气泡经 visualReport 劫持显示 HTML 预览
  class AlbWrapper extends String {
    constructor(albVal, kind) {
      let display = '';
      try {
        // 纯字符串（如线程 ID）原样显示，避免 JSON 引号导致 THREAD 参数不匹配；其余值 JSON 序列化
        display = typeof albVal === 'string' ? albVal : JSON.stringify(_albDisplayJs(albVal));
      } catch (e) { /* 序列化失败保持空串 */ }
      super(display);
      this.value = albVal;
      this.kind = kind || ''; // 'thread'：创建线程返回的包装器，预览显示旋转齿轮
    }
    static unwrap(v) { return v instanceof AlbWrapper ? v.value : v; }
    // 点击积木时的 HTML 预览：列表/字典/向量深色行样式（ALB 值与普通 JS 值均可）
    getHTML() {
      const root = document.createElement('div');
      root.style.cssText = 'min-width:180px;max-width:360px;font-family:system-ui,-apple-system,sans-serif;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);box-shadow:0 4px 16px rgba(0,0,0,0.3)';
      const v = this.value;
      // 线程包装器：标题栏旋转齿轮（THREAD_ICON[1]）+ 线程 ID
      if (this.kind === 'thread') {
        if (!document.getElementById('lisp-gear-spin-style')) {
          const st = document.createElement('style');
          st.id = 'lisp-gear-spin-style';
          st.textContent = '@keyframes lispGearSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}';
          (document.head || document.documentElement).appendChild(st);
        }
        const header = document.createElement('div');
        header.style.cssText = 'background:linear-gradient(135deg,#5c6bc0 0%,#3949ab 100%);padding:6px 12px;font-size:12px;font-weight:600;color:#fff;display:flex;align-items:center;gap:6px';
        const gear = document.createElement('img');
        gear.src = THREAD_ICON[1];
        gear.style.cssText = 'width:16px;height:16px;animation:lispGearSpin 2s linear infinite';
        header.appendChild(gear);
        header.appendChild(document.createTextNode('线程'));
        root.appendChild(header);
        const body = document.createElement('div');
        body.style.cssText = 'background:#1e1e1e;padding:8px;color:#d4d4d4;font-size:12px;font-family:Consolas,Menlo,monospace';
        body.textContent = String(v);
        root.appendChild(body);
        return root;
      }
      const isAlb = v && typeof v === 'object' && typeof v.k === 'string';
      const titles = { num: '数字', str: '字符串', list: '列表', map: '字典', vector: '向量', fn: '函数', struct: '结构体', nil: '空值' };
      const header = document.createElement('div');
      header.style.cssText = 'background:linear-gradient(135deg,#5c6bc0 0%,#3949ab 100%);padding:6px 12px;font-size:12px;font-weight:600;color:#fff';
      header.textContent = isAlb ? (v.k === 'str' && v.sym ? '符号' : titles[v.k] || 'ALB 值') : (Array.isArray(v) ? '列表' : '对象');
      root.appendChild(header);
      const body = document.createElement('div');
      body.style.cssText = 'background:#1e1e1e;padding:8px;max-height:260px;overflow:auto';
      let js = null;
      try { js = isAlb ? _albDisplayJs(v) : v; } catch (e) { /* 转换失败显示 null */ }
      body.appendChild(_buildValueDOM(js));
      root.appendChild(body);
      return root;
    }
  }

  // 解析可能已是对象的内容：对象/数组原样返回，其余转字符串后按 JSON 解析（非法时抛错由调用方捕获）
  // 兼容 moreDataTypes 等扩展的 SafeObject：继承 String、真实内容在 .value，递归解包嵌套包装
  function _safeParse(v) {
    const unwrap = (x) => {
      if (x instanceof String && 'value' in x) return unwrap(x.value);
      if (x !== null && typeof x === 'object' && typeof x.k === 'string') return x; // ALB 值原样保留，避免重建破坏内部结构
      if (Array.isArray(x)) return x.map(unwrap);
      if (x !== null && typeof x === 'object' && !(x instanceof String)) {
        const o = {};
        for (const [k, val] of Object.entries(x)) o[k] = unwrap(val);
        return o;
      }
      return x;
    };
    v = unwrap(v);
    if (v !== null && typeof v === 'object' && !(v instanceof String)) return v;
    return JSON.parse(String(v));
  }

  // 输出到控制台（优先 Gandi 的 runtime.logSystem 面板，原生 console 兜底）
  // level 可选 'warn'/'error'：报错级别用 warn（error 红字看不清），并弹出面板
  function logToConsole(msg, level) {
    const ls = runtime && runtime.logSystem;
    if (ls && typeof ls.log === 'function') {
      const fn = (level && typeof ls[level] === 'function') ? ls[level] : ls.log;
      fn.call(ls, '[Lisp]', msg);
      if (level && !runtime.isPlayerOnly && typeof ls.show === 'function') ls.show();
    }
    console.log('[Lisp]', msg);
  }

  // 调试日志（只走原生 console，不进 Gandi 面板）
  function debugLog(msg) {
    if (!_debugMode) return;
    console.log('[Lisp调试]', msg);
  }
  function fmt(v) {
    try { const s = JSON.stringify(v); return s === undefined ? String(v) : s; } catch (e) { return String(v); }
  }

  // ========== 扩展类 ==========
  class LispInterpreter {
    constructor() {
      this._alb = createInterpreter();
      this._interpreterId = 'Normal'; // 当前解释器方言 ID（setInterpreter/getInterpreterId 积木）
      this._alb.interpreterId = 'Normal';
      this._alb.env.setLocal('*interpreter*', ALBInternal.vStr('Normal')); // Lisp 侧可读，新建线程复制环境时自动继承
      this._returnMap = {}; // 返回值存储表（下划线命名，避免与 returnMap 积木方法撞名）
      this._threads = {};
      this._threadSeq = 0;
      this._threadRunning = {}; // 线程ID → 是否正在运行（供“线程正在运行?”积木查询）
      this._pendingHatThreads = []; // 本次ALB运行中函数调用触发的帽子线程（供runCode等待）
      this._currentThreadId = ''; // 当前正在执行ALB的线程ID（供帽子THREAD参数注入）
      this._hatCacheMode = false; // 重算遍标志：true时帽子函数直接取捕获的返回值，不再触发（供积木层await后重算）
      this._threadResult = {}; // 线程ID → 最近一次运行的返回值
      this._stopped = false; // 项目是否已停止（绿旗重置）
      this._hatThreads = []; // 正在同步执行的帽子线程，停止时统一清理
      this.runtime = runtime; // 供可扩展模块 initExpandableBlocks 读取
      // 兜底：模块初始化失败不应阻断整个扩展加载
      try {
        if (typeof initExpandableBlocks === "function") initExpandableBlocks(this);
      } catch (e) {
        console.warn('[Lisp] 可扩展积木初始化失败:', e);
      }
      // 注册五方言文件类型到 Gandi 文件系统 + Monaco 语法高亮（非 Gandi 环境静默跳过）
      this._registerFileTypes();
      // 模仿 Arkos：监听项目停止/启动事件，停止时立即清理帽子线程
      if (runtime && typeof runtime.on === 'function') {
        runtime.on('PROJECT_STOP_ALL', () => {
          this._stopped = true;
          this._hatThreads.forEach(t => this._stopThreadSafe(t));
          this._hatThreads = [];
          this._threadRunning = {}; // 停止后所有线程视为不在运行
          debugLog('收到 PROJECT_STOP_ALL：已停止所有帽子线程');
        });
        runtime.on('PROJECT_START', () => {
          this._stopped = false;
        });
      }
      // 劫持 visualReport：点击 ALB 包装器积木时气泡显示 HTML 预览（与更好的弹窗同一思路）
      if (runtime && typeof runtime.visualReport === 'function' && !runtime._lispPreviewHijacked) {
        runtime._lispPreviewHijacked = true;
        const origVisualReport = runtime.visualReport;
        runtime.visualReport = function (blockId, value) {
          if (value instanceof AlbWrapper) {
            const Blockly = runtime.scratchBlocks || window.ScratchBlocks || window.Blockly || null;
            const workspace = Blockly && Blockly.getMainWorkspace();
            const block = workspace && workspace.getBlockById(blockId);
            if (block) {
              Blockly.DropDownDiv.hideWithoutAnimation();
              Blockly.DropDownDiv.clearContent();
              const elem = document.createElement('div');
              elem.setAttribute('class', 'valueReportBox');
              elem.append(value.getHTML());
              elem.style.maxWidth = 'none';
              elem.style.maxHeight = 'none';
              elem.style.textAlign = 'left';
              elem.style.userSelect = 'none';
              Blockly.DropDownDiv.getContentDiv().appendChild(elem);
              Blockly.DropDownDiv.setColour(Blockly.Colours.valueReportBackground, Blockly.Colours.valueReportBorder);
              Blockly.DropDownDiv.showPositionedByBlock(workspace, block);
              return;
            }
          }
          return origVisualReport.call(runtime, blockId, value);
        };
      }
    }

    // 获取/创建线程解释器（复制主环境，同 ID 共享数据）
    _getThread(threadId) {
      if (!this._threads[threadId]) {
        debugLog('创建线程解释器 ' + threadId);
        const alb = createInterpreter();
        for (const [k, v] of this._alb.env.vars) {
          try { alb.env.setLocal(k, v); } catch(e) {}
        }
        alb._installPrintCapture();
        alb.setDialect(this._alb.dialect || 'Normal'); // 继承主解释器方言（兼容层绑定+语法改写）
        this._threads[threadId] = alb;
      }
      return this._threads[threadId];
    }

    // 在主解释器 + 所有线程解释器注册函数（已标记 lazyArgs 的同步到 vFn）
    _setFuncEverywhere(name, fn) {
      const lazy = !!(_definedFunctions[name] && _definedFunctions[name].lazyArgs);
      this._alb.setFunc(name, fn);
      if (lazy) this._markLazy(this._alb, name);
      for (const tid in this._threads) {
        try { this._threads[tid].setFunc(name, fn); if (lazy) this._markLazy(this._threads[tid], name); } catch(e) {}
      }
    }

    // 给解释器里已注册的 vFn 设置 lazyArgs 标记（未注册时静默跳过）
    _markLazy(alb, name, on = true) {
      try { const v = alb.env.get(name); if (v && v.k === 'fn') v.fn.lazyArgs = !!on; } catch (e) {}
    }

    // 统一的函数调用体：有code执行ALB代码；否则异步触发帽子（runtime正常推进，可停止），由runCode等待
    _callFunc(funcName, callArgs) {
      const m = _definedFunctions[funcName] || {};
      const pNames = m.paramNames || [];
      const pObj = {};
      pNames.forEach((name, idx) => { pObj[name] = idx < callArgs.length ? callArgs[idx] : null; });
      for (const [k, v] of Object.entries(pObj)) this._alb.setVar(k, v);
      debugLog('函数调用 ' + funcName + ' 实参=' + fmt(callArgs) + ' 注入=' + fmt(pObj) + ' 有code=' + !!m.code);
      const c = m.code || '';
      if (c) {
        try {
          const res = this._alb.run(c);
          if (res.output && res.output.length) res.output.forEach(l => logToConsole(l));
          return res.result;
        } catch (e) {
          if (_errorMode === 'report') logToConsole(funcName + ' 执行出错: ' + e.message, 'warn');
          return null;
        }
      }
      // 函数体=帽子下脚本：CCW原生异步机制（参考lpp/wit_cat）——触发帽子，由积木层await等跑完后用捕获的返回值重算
      const argsKey = JSON.stringify(callArgs);
      if (this._hatCacheMode) {
        // 重算遍：显式注册无返回值的函数第一遍已跑过，不再触发；有返回值且实参与捕获时一致→直接取捕获值（不重复触发）
        if (m.hasReturn === false) return null;
        if (m.returnValueArgs === argsKey) return m.returnValue !== undefined ? m.returnValue : null;
      }
      this._triggerHatAsync(funcName, pObj);
      m.returnValueArgs = argsKey; // 记录本次触发的实参，重算时据此判断缓存是否有效（实参变了→重新触发）
      return m.returnValue !== undefined ? m.returnValue : null;
    }

    // 异步触发帽子（模仿witcat：startHatsWithParams后由runtime正常推进，不手动stepThread）
    _triggerHatAsync(funcName, pObj) {
      if (!runtime || typeof runtime.startHatsWithParams !== 'function') return [];
      let threads = [];
      try {
        threads = runtime.startHatsWithParams(EXTENSION_ID + '_defineFunc', {
          parameters: { PARAMS: JSON.stringify(pObj), THREAD: String(this._currentThreadId || '') },
          fields: { TEXT: funcName },
        }) || [];
      } catch (e) {
        debugLog('⚠ 触发帽子失败: ' + e.message);
        return [];
      }
      threads = this._filterHatThreads(threads, funcName);
      threads.forEach(t => {
        if (this._pendingHatThreads.indexOf(t) === -1) this._pendingHatThreads.push(t);
        if (this._hatThreads.indexOf(t) === -1) this._hatThreads.push(t); // 供PROJECT_STOP_ALL统一清理
      });
      debugLog('异步触发帽子 ' + funcName + ' 匹配线程数=' + threads.length);
      return threads;
    }

    // 轮询等待帽子线程完成（async，可停止）；结束后捕获返回值并清除线程运行态
    _watchHatThreads(threadId, threads) {
      const self = this;
      return new Promise((resolve) => {
        const check = () => {
          const waiting = threads.some(t => runtime && runtime.threads.indexOf(t) !== -1);
          if (!waiting || self._stopped) {
            // 捕获返回值（_returnMap[topBlock]）→ 存入对应函数meta.returnValue与_threadResult
            threads.forEach(t => {
              if (t.topBlock && self._returnMap[t.topBlock] !== undefined) {
                const val = self._returnMap[t.topBlock];
                const fname = self._threadFuncName(t);
                if (fname && _definedFunctions[fname]) {
                  _definedFunctions[fname].returnValue = val;
                  debugLog('捕获返回值 ' + fname + ' = ' + fmt(val));
                }
                self._threadResult[threadId] = val;
                delete self._returnMap[t.topBlock];
              }
            });
            self._threadRunning[threadId] = false;
            resolve();
          } else {
            setTimeout(check, 50);
          }
        };
        check();
      });
    }

    // 读帽子线程对应的函数名（从topBlock积木的FUNC值）
    _threadFuncName(t) {
      if (!runtime || !runtime.targets || !t || !t.topBlock) return '';
      for (const target of runtime.targets) {
        const blocks = target.blocks && target.blocks._blocks;
        if (blocks && blocks[t.topBlock]) return this._hatFuncName(blocks[t.topBlock], blocks);
      }
      return '';
    }

    // 确保函数已注册（帽子未触发时也可调用）
    _ensureFuncRegistered(funcName) {
      if (!funcName || this._alb.has(funcName) || _moduleFuncs.has(funcName)) return;
      debugLog('预注册函数 ' + funcName + '（扫描帽子/帽子触发）');
      this._setFuncEverywhere(funcName, (...callArgs) => this._callFunc(funcName, callArgs));
    }

    // 安全停止线程（stopThread失效时兑底从线程列表移除）
    _stopThreadSafe(t) {
      try { if (runtime && typeof runtime.stopThread === 'function') runtime.stopThread(t); } catch (e) {}
      if (runtime && runtime.threads) {
        const idx = runtime.threads.indexOf(t);
        if (idx !== -1) runtime.threads.splice(idx, 1);
      }
    }

    // 按帽子FUNC值过滤线程：不匹配的立即停止（fields无法过滤输入框，只能事后过滤）
    _filterHatThreads(threads, funcName) {
      if (!runtime || !runtime.targets) return threads;
      const keep = [];
      for (const t of threads) {
        const name = this._threadFuncName(t);
        if (!name || name === funcName) {
          keep.push(t);
        } else {
          debugLog('过滤不匹配帽子线程 FUNC=' + name + '（需要' + funcName + '），立即停止');
          this._stopThreadSafe(t);
        }
      }
      return keep;
    }

    // 从帽子积木读FUNC值（兼容field和输入框shadow）
    _hatFuncName(b, blocks) {
      if (b.fields && b.fields.FUNC) return Cast.toString(b.fields.FUNC.value);
      if (b.inputs && b.inputs.FUNC) {
        const shadowId = b.inputs.FUNC.shadow || b.inputs.FUNC.block;
        const sh = blocks[shadowId];
        if (sh && sh.fields && sh.fields.TEXT) return Cast.toString(sh.fields.TEXT.value);
      }
      return '';
    }

    // 扫描项目中所有定义帽子，预注册函数（不依赖帽子被触发）
    _syncHatFunctions() {
      if (!runtime || !runtime.targets) return;
      for (const target of runtime.targets) {
        const blocks = target.blocks && target.blocks._blocks;
        if (!blocks) continue;
        for (const id in blocks) {
          const b = blocks[id];
          if (b && b.opcode === EXTENSION_ID + '_defineFunc') {
            this._ensureFuncRegistered(this._hatFuncName(b, blocks));
          }
        }
      }
    }

    // ========== 打开在线文档 ==========
    openDocs() {
      const a = document.createElement('a');
      a.href = 'https://lichtom.github.io/lispInterpreter/docs.html';
      a.rel = 'noopener noreferrer';
      a.target = '_blank';
      a.click();
    }

    getInfo() {
      return {
        id: EXTENSION_ID,
        name: translate('ext.name'),
        color1: '#2b2b2b',
        color2: '#6d6d6d',
        color3: '#adadad',
        menuIconURI: EXTENSION_ICON,
        blocks: [
          // 文档按钮
          {
            blockType: 'button',
            text: translate('button.docs'),
            onClick: () => this.openDocs(),
          },
          {
            blockType: BlockType.LABEL,
            text: translate('label.basic'),
          },
          // 帽子：定义函数
          {
            opcode: 'defineFunc',
            blockType: BlockType.HAT,
            isEdgeActivated: false,
            shouldRestartExistingThreads: false,
            text: translate('block.defineFunc'),
            arguments: {
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
              PARAMS: { type: 'ccw_hat_parameter' },
              THREAD: { type: 'ccw_hat_parameter' },
            }
          },
          {
            opcode: 'returnExpr',
            blockType: BlockType.COMMAND,
            isTerminal: true,
            text: translate('block.returnExpr'),
            arguments: {
              VALUE: { type: ArgumentType.STRING, defaultValue: '0' },
            }
          },
          {
            opcode: 'registerFunc',
            blockType: BlockType.COMMAND,
            text: translate('block.registerFunc'),
            arguments: {
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
              PARAMS: { type: ArgumentType.STRING, defaultValue: '["x","y"]' },
              RETURN: { type: ArgumentType.STRING, menu: 'returnMenu', defaultValue: 'return' },
            },
            // 可扩展「模块」参数（最多1个）：有模块名时函数注册到模块，需 use/import/require 导入后调用
            dynamicArgsInfo: {
              dynamicArgTypes: ['s'],
              maxArgs: 1,
              paramsIncrement: 1,
              defaultValues: 'myModule',
            }
          },
          // 注册函数（直接注册ALB代码作为函数体）
          {
            opcode: 'registerCode',
            blockType: BlockType.COMMAND,
            text: translate('block.registerCode'),
            arguments: {
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
              PARAMS: { type: ArgumentType.STRING, defaultValue: '["x","y"]' },
              CODE: { type: ArgumentType.STRING, defaultValue: '(+ x y)' },
            },
            dynamicArgsInfo: {
              dynamicArgTypes: ['s'],
              maxArgs: 1,
              paramsIncrement: 1,
              defaultValues: 'myModule',
            }
          },
          // 设置函数参数不计算（类似宏）：调用时实参以代码文本传入
          {
            opcode: 'setFuncLazy',
            blockType: BlockType.COMMAND,
            text: translate('block.setFuncLazy'),
            arguments: {
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
              ENABLE: { type: ArgumentType.STRING, menu: 'lazyMenu', defaultValue: 'yes' },
            }
          },
          '---',
          // 线程是否正在运行
          {
            opcode: 'createThread',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: "[ICON] " + translate('block.createThread'),
            arguments: {
              ICON: { type: ArgumentType.IMAGE, dataURI: THREAD_ICON[1] },
            }
          },
          {
            opcode: 'isThreadRunning',
            blockType: BlockType.BOOLEAN,
            text: "[ICON] " + translate('block.isThreadRunning'),
            arguments: {
              ICON: { type: ArgumentType.IMAGE, dataURI: THREAD_ICON[1] },
            }
          },
          // 函数返回值
          {
            opcode: 'funcResult',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.funcResult'),
            arguments: {
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
            }
          },
          // 线程返回值
          {
            opcode: 'threadResult',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: "[ICON] " + translate('block.threadResult'),
            arguments: {
              ICON: { type: ArgumentType.IMAGE, dataURI: THREAD_ICON[1] },
            }
          },
          // 线程的所有变量
          {
            opcode: 'threadVars',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: "[ICON] " + translate('block.threadVars'),
            arguments: {
              ICON: { type: ArgumentType.IMAGE, dataURI: THREAD_ICON[1] },
            }
          },
          // 线程的所有函数
          {
            opcode: 'threadFuncs',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: "[ICON] " + translate('block.threadFuncs'),
            arguments: {
              ICON: { type: ArgumentType.IMAGE, dataURI: THREAD_ICON[1] },
            }
          },
          '---',
          // 运行代码（始终异步启动，不阻塞；用“线程正在运行?”积木查询状态）
          {
            opcode: 'runCode',
            blockType: BlockType.COMMAND,
            text: translate('block.runCode'),
            arguments: {
              CODE: { type: ArgumentType.STRING, defaultValue: '(print "hello")' },
              VARS: { type: ArgumentType.STRING, defaultValue: '{}' },
              ASYNC: { type: ArgumentType.STRING, menu: 'asyncMenu', defaultValue: 'sync' },
            }
          },
          // 运行文件（从 Gandi 文件系统选解释器文件，语义同运行代码）
          {
            opcode: 'runFile',
            blockType: BlockType.COMMAND,
            text: translate('block.runFile'),
            arguments: {
              FILE: { type: ArgumentType.STRING, menu: 'albFileMenu' },
              VARS: { type: ArgumentType.STRING, defaultValue: '{}' },
              ASYNC: { type: ArgumentType.STRING, menu: 'asyncMenu', defaultValue: 'sync' },
            }
          },
          // 表达式
          {
            opcode: 'evalExpr',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.evalExpr'),
            arguments: {
              EXPR: { type: ArgumentType.STRING, defaultValue: '(+ 1 2)' },
              VARS: { type: ArgumentType.STRING, defaultValue: '{}' },
            }
          },
          '---',
          // 检查代码
          {
            opcode: 'checkCode',
            blockType: BlockType.BOOLEAN,
            text: translate('block.checkCode'),
            arguments: {
              CODE: { type: ArgumentType.STRING, defaultValue: '(+ 1 2)' },
              MODE: { type: ArgumentType.STRING, menu: 'checkModeMenu', defaultValue: 'syntax' },
            }
          },
          '---',
          // 设置报错模式
          {
            opcode: 'setErrorMode',
            blockType: BlockType.COMMAND,
            text: translate('block.setErrorMode'),
            arguments: {
              MODE: { type: ArgumentType.STRING, menu: 'errorModeMenu', defaultValue: 'report' },
            }
          },
          // 设置循环限制
          {
            opcode: 'setLoopLimit',
            blockType: BlockType.COMMAND,
            text: translate('block.setLoopLimit'),
            arguments: {
              TIMES: { type: ArgumentType.NUMBER, defaultValue: 10000 },
            }
          },
          '---',
          {
            blockType: BlockType.LABEL,
            text: translate('label.advanced'),
          },
          // 高级：JSON 转 ALB 对象报告积木（可嵌入返回值等输入框）
          {
            opcode: 'returnList',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.returnList'),
            arguments: {
              LIST: { type: ArgumentType.STRING, defaultValue: '[1,2,3]' },
            }
          },
          {
            opcode: 'returnMap',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.returnMap'),
            arguments: {
              MAP: { type: ArgumentType.STRING, defaultValue: '{"a":1}' },
            }
          },
          {
            opcode: 'returnVector',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.returnVector'),
            arguments: {
              VECTOR: { type: ArgumentType.STRING, defaultValue: '[1,2,3]' },
            }
          },
          // 高级：ALB 值构造积木（数字/字符串/符号/函数/结构体/空值，补齐全部值类型）
          {
            opcode: 'makeNum',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeNum'),
            arguments: {
              N: { type: ArgumentType.NUMBER, defaultValue: 0 },
            }
          },
          {
            opcode: 'makeStr',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeStr'),
            arguments: {
              S: { type: ArgumentType.STRING, defaultValue: 'hello' },
            }
          },
          {
            opcode: 'makeSym',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeSym'),
            arguments: {
              SYM: { type: ArgumentType.STRING, defaultValue: 'x' },
            }
          },
          {
            opcode: 'makeLambda',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeLambda'),
            arguments: {
              PARAMS: { type: ArgumentType.STRING, defaultValue: '["x"]' },
              BODY: { type: ArgumentType.STRING, defaultValue: '(+ x 1)' },
            }
          },
          {
            opcode: 'makeStruct',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeStruct'),
            arguments: {
              TYPE: { type: ArgumentType.STRING, defaultValue: 'point' },
              FIELDS: { type: ArgumentType.STRING, defaultValue: '{"x":0,"y":0}' },
            }
          },
          {
            opcode: 'makeNil',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeNil'),
            arguments: {}
          },
          '---',
          {
            blockType: BlockType.LABEL,
            text: translate('label.interpreter'),
          },
          // 解释器：方言选择（菜单不可放入积木）+ 当前 ID 查询；THREAD 留空作用于主解释器，填线程 ID 则单独设置/查询该线程
          {
            opcode: 'setInterpreter',
            blockType: BlockType.COMMAND,
            text: translate('block.setInterpreter'),
            arguments: {
              TYPE: { type: ArgumentType.STRING, menu: 'interpreterTypes', defaultValue: 'Normal' },
            }
          },
          {
            opcode: 'getInterpreterId',
            blockType: BlockType.REPORTER,
            text: translate('block.getInterpreterId'),
            arguments: {}
          },
          '---',
          {
            blockType: BlockType.LABEL,
            text: translate('label.modules'),
          },
          // 模块：创建/拷贝函数/变量常量/删除（模块表全线程共享，导入语法见各方言 use/import/use-package/require）
          {
            opcode: 'createModule',
            blockType: BlockType.COMMAND,
            text: translate('block.createModule'),
            arguments: {
              NAME: { type: ArgumentType.STRING, defaultValue: 'myModule' },
            }
          },
          {
            opcode: 'copyFuncToModule',
            blockType: BlockType.COMMAND,
            text: translate('block.copyFuncToModule'),
            arguments: {
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
              MODULE: { type: ArgumentType.STRING, defaultValue: 'myModule' },
            }
          },
          {
            opcode: 'copyModuleFunc',
            blockType: BlockType.COMMAND,
            text: translate('block.copyModuleFunc'),
            arguments: {
              SRC: { type: ArgumentType.STRING, defaultValue: 'myModule' },
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
              DST: { type: ArgumentType.STRING, defaultValue: 'otherModule' },
            }
          },
          {
            opcode: 'moduleVar',
            blockType: BlockType.COMMAND,
            text: translate('block.moduleVar'),
            arguments: {
              MODULE: { type: ArgumentType.STRING, defaultValue: 'myModule' },
              KIND: { type: ArgumentType.STRING, menu: 'moduleVarMenu', defaultValue: 'var' },
              NAME: { type: ArgumentType.STRING, defaultValue: 'x' },
              VALUE: { type: ArgumentType.STRING, defaultValue: '0' },
            }
          },
          {
            opcode: 'deleteModule',
            blockType: BlockType.COMMAND,
            text: translate('block.deleteModule'),
            arguments: {
              NAME: { type: ArgumentType.STRING, defaultValue: 'myModule' },
            }
          },
          // 设置模块内函数宏式调用（需指定模块名，只影响该模块内的函数，不动全局与其他模块）
          {
            opcode: 'moduleFuncLazy',
            blockType: BlockType.COMMAND,
            text: translate('block.moduleFuncLazy'),
            arguments: {
              MODULE: { type: ArgumentType.STRING, defaultValue: 'myModule' },
              FUNC: { type: ArgumentType.STRING, defaultValue: 'myFunc' },
              ENABLE: { type: ArgumentType.STRING, menu: 'lazyMenu', defaultValue: 'yes' },
            }
          },
          // 在模块环境内运行代码（可定义函数/变量、(export …) 声明导出清单）
          {
            opcode: 'runModuleCode',
            blockType: BlockType.COMMAND,
            text: translate('block.runModuleCode'),
            arguments: {
              NAME: { type: ArgumentType.STRING, defaultValue: 'myModule' },
              CODE: { type: ArgumentType.STRING, defaultValue: '(export myFunc)' },
            }
          },
          // 注册模块=积木版导入：把模块绑定复制进主解释器+所有线程（等效 use）；前缀非空时绑定为 前缀.名字（等效 use :as）
          {
            opcode: 'registerModule',
            blockType: BlockType.COMMAND,
            text: translate('block.registerModule'),
            arguments: {
              NAME: { type: ArgumentType.STRING, defaultValue: 'myModule' },
              PREFIX: { type: ArgumentType.STRING, defaultValue: '' },
            }
          },
          // 模块查询：所有模块名 / 模块内所有函数名（JSON 数组）
          {
            opcode: 'allModules',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.allModules'),
            arguments: {}
          },
          {
            opcode: 'moduleFuncs',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.moduleFuncs'),
            arguments: {
              NAME: { type: ArgumentType.STRING, defaultValue: 'myModule' },
            }
          },
          '---',
          {
            blockType: BlockType.LABEL,
            text: translate('label.tools'),
          },
          // 工具：可扩展参数积木（用法与更好的弹窗一致：dynamicArgsInfo 声明 + getDynamicArgs 收集）
          {
            opcode: 'makeList',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeList'),
            arguments: {},
            dynamicArgsInfo: {
              dynamicArgTypes: ['s'],
              joinCh: ',',
              paramsIncrement: 1,
              defaultValues: '',
            }
          },
          {
            opcode: 'makeMap',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.makeMap'),
            arguments: {},
            dynamicArgsInfo: {
              dynamicArgTypes: ['s'],
              joinCh: (i) => (i === 0 ? '' : i % 2 === 1 ? ':' : ','),
              paramsIncrement: 2,
              defaultValues: (i) => (i % 2 === 0 ? '键' + (Math.floor(i / 2) + 1) : '值'),
            }
          },
          // 获取文件内容（任意类型，从 Gandi 文件系统读取文本）
          {
            opcode: 'fileContent',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.fileContent'),
            arguments: {
              FILE: { type: ArgumentType.STRING, menu: 'anyFileMenu' },
            }
          },
        ],
        menus: {
          interpreterTypes: {
            acceptReporters: false, // 菜单不允许放入积木
            items: INTERPRETER_TYPES.map(t => t === 'JSLike' ? { text: translate('menu.interpreter.jslike'), value: 'JSLike' } : t),
          },
          checkModeMenu: {
            acceptReporters: false,
            items: [
              { text: translate('menu.checkMode.syntax'), value: 'syntax' },
              { text: translate('menu.checkMode.runtime'), value: 'runtime' },
            ]
          },
          errorModeMenu: {
            acceptReporters: false,
            items: [
              { text: translate('menu.errorMode.report'), value: 'report' },
              { text: translate('menu.errorMode.silent'), value: 'silent' },
            ]
          },
          asyncMenu: {
            acceptReporters: false,
            items: [
              { text: translate('menu.async.sync'), value: 'sync' },
              { text: translate('menu.async.async'), value: 'async' },
            ]
          },
          returnMenu: {
            acceptReporters: false,
            items: [
              { text: translate('menu.return.yes'), value: 'return' },
              { text: translate('menu.return.no'), value: 'none' },
            ]
          },
          lazyMenu: {
            acceptReporters: false,
            items: [
              { text: translate('menu.lazy.yes'), value: 'yes' },
              { text: translate('menu.lazy.no'), value: 'no' },
            ]
          },
          moduleVarMenu: {
            acceptReporters: false,
            items: [
              { text: translate('menu.moduleVar.var'), value: 'var' },
              { text: translate('menu.moduleVar.const'), value: 'const' },
            ]
          },
          // 文件菜单：动态方法枚举 Gandi 文件（同更好的弹窗 popupFileMenu 模式）
          albFileMenu: {
            acceptReporters: true,
            items: '_getAlbFileList'
          },
          anyFileMenu: {
            acceptReporters: true,
            items: '_getAnyFileList'
          },
        }
      };
    }

    // ========== 帽子：定义函数（被 startHatsWithParams 触发，模仿 witcat response） ==========
    defineFunc(args, util) {
      const funcName = Cast.toString(args.FUNC);
      const paramsJson = Cast.toString(args.PARAMS);
      const threadId = Cast.toString(args.THREAD);
      debugLog('帽子触发 defineFunc FUNC=' + funcName + ' PARAMS原文=' + paramsJson + ' THREAD=' + threadId);
      let paramsObj = {};
      try { paramsObj = JSON.parse(paramsJson) || {}; } catch (e) { paramsObj = {}; debugLog('  PARAMS解析失败: ' + e.message); }

      // 存储参数和代码
      if (!_definedFunctions[funcName]) _definedFunctions[funcName] = {};
      const meta = _definedFunctions[funcName];
      if (!meta.paramNames) meta.paramNames = Object.keys(paramsObj).filter(k => k !== '__code__');
      if (paramsObj.__code__) meta.code = paramsObj.__code__;
      // 记录本帽子的topBlock（供注册函数精确捕获返回值）
      if (util && util.thread && util.thread.topBlock) meta.topBlock = util.thread.topBlock;
      // 记录调用方线程ID（THREAD参数注入），并注入为ALB变量供函数体使用
      if (threadId) { meta.threadId = threadId; this._alb.setVar('__thread__', threadId); }
      debugLog('  meta存储 paramNames=' + fmt(meta.paramNames) + ' 有code=' + !!meta.code + ' topBlock=' + meta.topBlock);

      // 自注册函数（帽子存在即可调用，不依赖 registerFunc）
      this._ensureFuncRegistered(funcName);

      // 注入参数值（供帽子下方脚本使用）
      for (const [key, val] of Object.entries(paramsObj)) {
        if (key !== '__code__') this._alb.setVar(key, val);
      }
      debugLog('  参数已注入主解释器，帽子返回true（模仿witcat response/DollyPro）');
      return true;
    }

    // ========== 注册函数（仅注册，不预跑帽子；函数体在调用时异步执行，由runCode等待） ==========
    registerFunc(args) {
      this._stopped = false; // 用户主动执行，清除停止标志
      const funcName = Cast.toString(args.FUNC);
      const paramsJson = Cast.toString(args.PARAMS);
      const returnRaw = Cast.toString(args.RETURN);
      const hasReturn = !(returnRaw === 'none' || returnRaw === '无返回值' || returnRaw === 'no return value');
      let paramNames = [];
      try {
        paramNames = JSON.parse(paramsJson);
        if (!Array.isArray(paramNames)) paramNames = [];
      } catch (e) { paramNames = []; }
      debugLog('注册函数 FUNC=' + funcName + ' paramNames=' + fmt(paramNames) + ' hasReturn=' + hasReturn);
      if (!_definedFunctions[funcName]) _definedFunctions[funcName] = {};
      _definedFunctions[funcName].paramNames = paramNames;
      _definedFunctions[funcName].hasReturn = hasReturn;
      if (!hasReturn) delete _definedFunctions[funcName].returnValue;
      // 可扩展「模块」参数（最多1）：有模块名→注册到模块，不占全局命名空间
      const dyn = getDynamicArgs(args);
      const moduleName = dyn.length ? Cast.toString(dyn[0]).trim() : '';
      if (moduleName) { this._registerToModule(moduleName, funcName); return; }
      _moduleFuncs.delete(funcName);
      // 仅注册函数到ALB（主+所有线程），不触发帽子（函数体在被调用时才跑）
      this._setFuncEverywhere(funcName, (...callArgs) => this._callFunc(funcName, callArgs));
      debugLog('已注册 ' + funcName + '（不预跑帽子）到主解释器+' + Object.keys(this._threads).length + '个线程');
    }

    // ========== 注册函数（直接注册ALB代码作为函数体，调用时同步执行并返回结果） ==========
    registerCode(args) {
      this._stopped = false; // 用户主动执行，清除停止标志
      const funcName = Cast.toString(args.FUNC);
      const paramsJson = Cast.toString(args.PARAMS);
      const code = Cast.toString(args.CODE);
      let paramNames = [];
      try {
        paramNames = JSON.parse(paramsJson);
        if (!Array.isArray(paramNames)) paramNames = [];
      } catch (e) { paramNames = []; }
      debugLog('注册ALB函数 FUNC=' + funcName + ' paramNames=' + fmt(paramNames) + ' code=' + code);
      const dyn = getDynamicArgs(args);
      const moduleName = dyn.length ? Cast.toString(dyn[0]).trim() : '';
      // 模块函数的元信息按模块隔离（模块名::函数名），同名函数跨模块互不覆盖
      const metaKey = moduleName ? moduleName + '::' + funcName : funcName;
      if (!_definedFunctions[metaKey]) _definedFunctions[metaKey] = {};
      _definedFunctions[metaKey].paramNames = paramNames;
      _definedFunctions[metaKey].code = code; // 有code→同步执行ALB代码（模块函数在模块环境执行）
      _definedFunctions[metaKey].hasReturn = true;
      if (moduleName) { this._registerToModule(moduleName, funcName, metaKey); return; }
      _moduleFuncs.delete(funcName);
      this._setFuncEverywhere(funcName, (...callArgs) => this._callFunc(funcName, callArgs));
      debugLog('已注册ALB函数 ' + funcName + '（调用时同步执行代码）');
    }

    // ========== 注册函数到模块：构建 vFn 存模块环境，移除全局绑定（需先 use/import/require 导入才能调用） ==========
    // metaKey：代码函数用 模块名::函数名（按模块隔离）；帽子函数用全局函数名（帽子脚本按名匹配，返回值捕获也是全局）
    _registerToModule(moduleName, funcName, metaKey) {
      this._alb.createModule(moduleName);
      const key = metaKey || funcName;
      const self = this;
      const modRef = this._alb.getModule(moduleName); // 捕获模块引用：删除模块后已导入的函数仍可执行
      const fnVal = ALBInternal.vFn(ALBInternal.makeFunc({
        name: funcName, isNative: true,
        native: (a) => {
          const m = _definedFunctions[key] || {};
          if (m.code !== undefined) {
            // 代码函数：在模块环境执行，模块变量/常量无需导入即可见；参数直接注入子环境
            try {
              let mod;
              try { mod = self._alb.getModule(moduleName); } catch (err) { mod = modRef; }
              mod.env.parent = self._alb.env;
              mod.env.dialect = self._alb.dialect;
              const local = new ALBInternal.Env(mod.env);
              const pNames = m.paramNames || [];
              for (let i = 0; i < pNames.length; i++) local.setLocal(pNames[i], i < a.length ? a[i] : ALBInternal.NIL);
              const result = self._alb.evalIn(m.code, local);
              if (self._alb.output && self._alb.output.length) self._alb.output.forEach(l => logToConsole(l));
              return self._alb._toAlb(result);
            } catch (e) {
              if (_errorMode === 'report') logToConsole(funcName + ' 执行出错: ' + e.message, 'warn');
              return ALBInternal.NIL;
            }
          }
          // 帽子函数：仍走全局 meta（_watchHatThreads 按帽子函数名捕获返回值）
          return self._alb._toAlb(self._callFunc(funcName, a.map(ALBInternal.albToJs)));
        },
      }));
      const meta = _definedFunctions[key];
      if (meta && meta.lazyArgs) fnVal.fn.lazyArgs = true;
      this._alb.moduleSetFunc(moduleName, funcName, fnVal);
      _moduleFuncs.set(funcName, moduleName); // 帽子预注册跳过模块内函数
      this._alb.deleteVar(funcName);
      for (const tid in this._threads) { try { this._threads[tid].deleteVar(funcName); } catch (e) {} }
      debugLog('已注册 ' + funcName + ' 到模块 ' + moduleName + '（全局绑定已移除）');
    }

    // ========== 模块：创建/拷贝函数/变量常量/删除（模块表全线程共享） ==========
    createModule(args) {
      const name = Cast.toString(args.NAME).trim();
      if (!name) { if (_errorMode === 'report') logToConsole('模块名不能为空', 'warn'); return; }
      this._alb.createModule(name);
      debugLog('创建模块 ' + name);
    }

    copyFuncToModule(args) {
      const funcName = Cast.toString(args.FUNC);
      const moduleName = Cast.toString(args.MODULE).trim();
      try {
        if (!moduleName) throw new Error('模块名不能为空');
        const v = this._alb.env.get(funcName);
        if (!v || v.k !== 'fn') throw new Error('函数未注册: ' + funcName);
        this._alb.createModule(moduleName);
        this._alb.moduleSetFunc(moduleName, funcName, v);
        debugLog('拷贝函数 ' + funcName + ' 到模块 ' + moduleName);
      } catch (e) { if (_errorMode === 'report') logToConsole('拷贝函数到模块出错: ' + e.message, 'warn'); }
    }

    copyModuleFunc(args) {
      const src = Cast.toString(args.SRC).trim();
      const funcName = Cast.toString(args.FUNC);
      const dst = Cast.toString(args.DST).trim();
      try {
        if (!dst) throw new Error('目标模块名不能为空');
        const v = this._alb.moduleGetFunc(src, funcName);
        this._alb.createModule(dst);
        this._alb.moduleSetFunc(dst, funcName, v);
        debugLog('拷贝模块 ' + src + ' 的函数 ' + funcName + ' 到模块 ' + dst);
      } catch (e) { if (_errorMode === 'report') logToConsole('模块间拷贝函数出错: ' + e.message, 'warn'); }
    }

    moduleVar(args) {
      const moduleName = Cast.toString(args.MODULE).trim();
      const name = Cast.toString(args.NAME);
      const isConst = Cast.toString(args.KIND) === 'const';
      try {
        if (!moduleName) throw new Error('模块名不能为空');
        if (!name) throw new Error('变量名不能为空');
        this._alb.createModule(moduleName);
        let parsed;
        try { parsed = _safeParse(args.VALUE); } catch (e) { parsed = Cast.toString(args.VALUE); } // 非法JSON→按字符串
        this._alb.moduleSet(moduleName, name, parsed, isConst);
        debugLog('模块 ' + moduleName + ' 创建' + (isConst ? '常量' : '变量') + ' ' + name);
      } catch (e) { if (_errorMode === 'report') logToConsole('模块变量积木出错: ' + e.message, 'warn'); }
    }

    deleteModule(args) {
      const name = Cast.toString(args.NAME).trim();
      this._alb.deleteModule(name);
      // 清理本模块的注册标记，同名函数可重新全局注册；元信息保留，已导入的函数仍可执行
      for (const [fn, mn] of _moduleFuncs) { if (mn === name) _moduleFuncs.delete(fn); }
      debugLog('删除模块 ' + name + '（已导入的绑定不受影响）');
    }

    // ========== 设置模块内函数宏式调用：只影响指定模块内的函数（不动全局与其他模块） ==========
    moduleFuncLazy(args) {
      const moduleName = Cast.toString(args.MODULE).trim();
      const funcName = Cast.toString(args.FUNC);
      const on = Cast.toString(args.ENABLE) !== 'no';
      let mod = null;
      try { mod = moduleName ? this._alb.getModule(moduleName) : null; } catch (e) { mod = null; }
      const v = mod && mod.env.vars.get(funcName);
      const meta = _definedFunctions[moduleName + '::' + funcName];
      if (!mod || (!(v && v.k === 'fn') && !meta)) {
        if (_errorMode === 'report') logToConsole('模块 ' + moduleName + ' 中未注册函数: ' + funcName, 'warn');
        return;
      }
      if (meta) meta.lazyArgs = on; // 代码函数重新注册时保留标记
      if (v && v.k === 'fn') v.fn.lazyArgs = on; // 导入绑定共享同一 vFn 引用，同步生效
      debugLog('已设置 ' + moduleName + '::' + funcName + ' 参数不计算=' + on);
    }

    // ========== 在模块环境内运行代码：定义留在模块内，可 (export …) 声明导出清单 ==========
    runModuleCode(args) {
      this._stopped = false;
      const name = Cast.toString(args.NAME).trim();
      const code = Cast.toString(args.CODE);
      try {
        if (!name) throw new Error('模块名不能为空');
        this._alb.createModule(name);
        const mod = this._alb.getModule(name);
        // 模块环境挂到主环境之下：可读内置/全局变量，let/define/export 留在模块；
        // 父链保留，模块内定义的函数导入后调用时仍能访问内置函数
        mod.env.parent = this._alb.env;
        mod.env.dialect = this._alb.dialect;
        const result = this._alb.evalIn(code, mod.env);
        if (this._alb.output && this._alb.output.length) this._alb.output.forEach(l => logToConsole(l));
        debugLog('模块 ' + name + ' 运行代码 结果=' + fmt(result));
      } catch (e) { if (_errorMode === 'report') logToConsole('模块运行代码出错: ' + e.message, 'warn'); }
    }

    // ========== 注册模块（积木版导入）：把模块绑定复制进主解释器+所有线程，新线程自动继承；前缀非空时绑定为 前缀.名字 ==========
    registerModule(args) {
      const name = Cast.toString(args.NAME).trim();
      const prefix = Cast.toString(args.PREFIX).trim();
      try {
        if (!name) throw new Error('模块名不能为空');
        this._alb.useModule(name, prefix);
        for (const tid in this._threads) { try { this._threads[tid].useModule(name, prefix); } catch (e) {} }
        debugLog('注册模块 ' + name + (prefix ? ' 前缀=' + prefix : '') + '（已导入主解释器+所有线程）');
      } catch (e) { if (_errorMode === 'report') logToConsole('注册模块出错: ' + e.message, 'warn'); }
    }

    // ========== 模块查询：所有模块名 / 模块内所有函数名（JSON 数组，同 threadVars/threadFuncs 风格） ==========
    allModules() {
      return JSON.stringify(this._alb.moduleNames());
    }

    moduleFuncs(args) {
      const name = Cast.toString(args.NAME).trim();
      try {
        const mod = this._alb.getModule(name);
        const names = [];
        for (const [fn, val] of mod.env.vars) { if (val && val.k === 'fn') names.push(fn); }
        return JSON.stringify(names);
      } catch (e) { return '[]'; }
    }

    // ========== 设置函数参数不计算（类似宏）：调用时实参不求值，以代码文本传入函数体 ==========
    setFuncLazy(args) {
      const funcName = Cast.toString(args.FUNC);
      const on = Cast.toString(args.ENABLE) !== 'no';
      // 全局 meta 与按模块隔离的 meta（模块名::函数名）都同步，任一存在即可设置
      let found = false;
      if (_definedFunctions[funcName]) { _definedFunctions[funcName].lazyArgs = on; found = true; }
      for (const key of Object.keys(_definedFunctions)) {
        if (key.endsWith('::' + funcName)) { _definedFunctions[key].lazyArgs = on; found = true; }
      }
      if (!found) {
        if (_errorMode === 'report') logToConsole('函数未注册: ' + funcName, 'warn');
        return;
      }
      // 同步到主解释器、所有线程与所有模块里已注册的 vFn；之后再注册时 _setFuncEverywhere/_registerToModule 会读此标记
      this._markLazy(this._alb, funcName, on);
      for (const tid in this._threads) this._markLazy(this._threads[tid], funcName, on);
      this._markLazyInModules(funcName, on);
      debugLog('已设置 ' + funcName + ' 参数不计算=' + on);
    }

    // 同步 lazyArgs 标记到所有模块里的同名 vFn
    _markLazyInModules(name, on = true) {
      for (const mn of this._alb.moduleNames()) {
        try { const v = this._alb.getModule(mn).env.vars.get(name); if (v && v.k === 'fn') v.fn.lazyArgs = !!on; } catch (e) {}
      }
    }

    // ========== 返回值（配合定义帽子：保留填入的原始内容，不做 Cast.toString；ALB 包装器解包后存入，停止脚本） ==========
    returnExpr(args, util) {
      const topBlock = util.thread?.topBlock;
      if (topBlock) {
        this._returnMap[topBlock] = AlbWrapper.unwrap(args.VALUE);
        debugLog('返回值积木 topBlock=' + topBlock + ' 存入值=' + fmt(this._returnMap[topBlock]) + '，停止当前脚本');
        util.stopThisScript();
      } else {
        debugLog('⚠ 返回值积木：util.thread.topBlock不存在，无法存值');
      }
    }

    // ========== 高级：JSON 转 ALB 对象报告积木（点击返回内容，可嵌入返回值输入框，供 Lisp 侧直接使用） ==========
    returnList(args) {
      try {
        const arr = _safeParse(args.LIST);
        if (arr && typeof arr === 'object' && typeof arr.k === 'string') return new AlbWrapper(arr); // 已是 ALB 值：直通
        if (!Array.isArray(arr)) throw new Error('需要 JSON 数组');
        return new AlbWrapper(ALBInternal.vList(arr.map(ALBInternal.jsToAlb)));
      } catch (e) {
        if (_errorMode === 'report') logToConsole('列表积木出错: ' + e.message, 'warn');
        return new AlbWrapper(ALBInternal.NIL);
      }
    }

    returnMap(args) {
      try {
        const obj = _safeParse(args.MAP);
        if (obj && typeof obj === 'object' && typeof obj.k === 'string') return new AlbWrapper(obj); // 已是 ALB 值：直通
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('需要 JSON 对象');
        return new AlbWrapper(ALBInternal.jsToAlb(obj));
      } catch (e) {
        if (_errorMode === 'report') logToConsole('字典积木出错: ' + e.message, 'warn');
        return new AlbWrapper(ALBInternal.NIL);
      }
    }

    returnVector(args) {
      try {
        const arr = _safeParse(args.VECTOR);
        if (arr && typeof arr === 'object' && typeof arr.k === 'string') return new AlbWrapper(arr); // 已是 ALB 值：直通
        if (!Array.isArray(arr)) throw new Error('需要 JSON 数组');
        return new AlbWrapper({ k: 'vector', vec: arr.map(ALBInternal.jsToAlb) });
      } catch (e) {
        if (_errorMode === 'report') logToConsole('向量积木出错: ' + e.message, 'warn');
        return new AlbWrapper(ALBInternal.NIL);
      }
    }

    // ========== 高级：ALB 值构造积木（返回真正的 ALB 对象，可嵌入返回值供 Lisp 直接使用） ==========
    makeNum(args) {
      return new AlbWrapper(ALBInternal.vNum(Cast.toNumber(args.N)));
    }

    makeStr(args) {
      return new AlbWrapper(ALBInternal.vStr(Cast.toString(args.S)));
    }

    makeSym(args) {
      return new AlbWrapper(ALBInternal.vSym(Cast.toString(args.SYM)));
    }

    // lambda：参数名 JSON 数组 + ALB 代码体，闭包挂主解释器环境（与 let/define 造函数同构）
    makeLambda(args) {
      try {
        let paramNames = _safeParse(args.PARAMS);
        if (!Array.isArray(paramNames)) paramNames = [];
        const f = ALBInternal.makeFunc({ name: 'lambda' });
        f.params = paramNames.map(String);
        f.body = this._alb.parse(Cast.toString(args.BODY));
        f.closure = this._alb.env;
        return new AlbWrapper(ALBInternal.vFn(f));
      } catch (e) {
        if (_errorMode === 'report') logToConsole('函数积木出错: ' + e.message, 'warn');
        return new AlbWrapper(ALBInternal.NIL);
      }
    }

    makeStruct(args) {
      try {
        const type = Cast.toString(args.TYPE);
        const obj = _safeParse(args.FIELDS);
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('字段需要 JSON 对象');
        const fields = new Map();
        for (const [k, v] of Object.entries(obj)) fields.set(k, ALBInternal.jsToAlb(v));
        return new AlbWrapper({ k: 'struct', stype: type, fields });
      } catch (e) {
        if (_errorMode === 'report') logToConsole('结构体积木出错: ' + e.message, 'warn');
        return new AlbWrapper(ALBInternal.NIL);
      }
    }

    makeNil() {
      return new AlbWrapper(ALBInternal.NIL);
    }

    // ========== 解释器：方言选择（Scheme/Racket/CommonLisp 走兼容层，JSLike 走 JS 子集语法前端） ==========
    setInterpreter(args) {
      const id = Cast.toString(args.TYPE);
      if (!INTERPRETER_TYPES.includes(id)) {
        if (_errorMode === 'report') logToConsole('未知解释器类型: ' + id, 'warn');
        return;
      }
      const threadId = Cast.toString(args.THREAD).trim();
      if (threadId) {
        // 单独设置指定线程的方言（不存在则自动创建，与其他 THREAD 积木一致），不动主解释器与其他线程
        const alb = this._getThread(threadId);
        alb.setDialect(id);
        alb.env.setLocal('*interpreter*', ALBInternal.vStr(id));
        debugLog('线程 ' + threadId + ' 方言设为 ' + id);
        return;
      }
      this._interpreterId = id;
      this._alb.setDialect(id); // 安装方言兼容层（语法改写+常用绑定），旧方言绑定自动清理
      this._alb.env.setLocal('*interpreter*', ALBInternal.vStr(id));
      // 已存在的线程解释器同步切换（否则旧线程仍停留在旧方言）
      for (const tid in this._threads) {
        try { this._threads[tid].setDialect(id); this._threads[tid].env.setLocal('*interpreter*', ALBInternal.vStr(id)); } catch (e) {}
      }
    }

    getInterpreterId(args) {
      const threadId = Cast.toString(args.THREAD).trim();
      if (threadId) {
        const alb = this._threads[threadId];
        return alb ? (alb.dialect || 'Normal') : ''; // 查询不自动创建线程，不存在返回空串
      }
      return this._interpreterId;
    }

    // ========== 工具：可扩展参数组装积木（返回普通 JS 列表/对象，动态参数经 getDynamicArgs 按序号收集） ==========
    // 单项转换：对象先解包（包装器/SafeObject），ALB 值转回普通 JS 值，原始值保持原样
    _itemToJs(v) {
      if (v !== null && typeof v === 'object') {
        const p = _safeParse(v);
        if (p && typeof p === 'object' && typeof p.k === 'string') return ALBInternal.albToJs(p);
        return p;
      }
      return v;
    }

    makeList(args) {
      try {
        const items = getDynamicArgs(args);
        return new AlbWrapper(items.map(v => this._itemToJs(v)));
      } catch (e) {
        if (_errorMode === 'report') logToConsole('创建列表积木出错: ' + e.message, 'warn');
        return new AlbWrapper(ALBInternal.NIL);
      }
    }

    makeMap(args) {
      try {
        const vals = getDynamicArgs(args);
        const obj = {};
        for (let i = 0; i + 1 < vals.length; i += 2) {
          obj[Cast.toString(vals[i])] = this._itemToJs(vals[i + 1]);
        }
        return new AlbWrapper(obj);
      } catch (e) {
        if (_errorMode === 'report') logToConsole('创建字典积木出错: ' + e.message, 'warn');
        return new AlbWrapper(ALBInternal.NIL);
      }
    }

    // 返回值展示：对象（ALB 值或普通 JS 值）转为 JSON 字符串，其余原样返回
    _displayReturn(v) {
      if (v && typeof v === 'object') {
        try { return JSON.stringify(typeof v.k === 'string' ? _albDisplayJs(v) : v); } catch (e) { return ''; }
      }
      return v;
    }

    // ========== 运行代码（等待完成/直接运行；帽子由runtime正常推进，等待用async轮询，可停止） ==========
    // ========== Gandi 文件系统：注册五方言文件类型 + Monaco 高亮（参考更好的弹窗 _registerPopupFileType） ==========
    _registerFileTypes() {
      try {
        const assetTypes = runtime && runtime.gandi && runtime.gandi._supportedAssetTypes;
        if (assetTypes) {
          for (const ft of FILE_FORMATS) {
            if (assetTypes.findIndex(t => t.runtimeFormat === ft.format) === -1) {
              assetTypes.push({ contentType: 'text/plain', name: ft.name, runtimeFormat: ft.format, immutable: false });
            }
          }
          debugLog('已注册文件类型 ' + FILE_FORMATS.map(f => '.' + f.format).join(' '));
        }
      } catch (e) { console.warn('[Lisp] 注册文件类型失败:', e); }
      this._registerFileHighlight();
    }

    // Monaco 语法高亮：Lisp 系共用一套 tokenizer，类JS 用 JS 风格（参考更多文件.js registerMonacoLanguages）
    _registerFileHighlight() {
      try {
        if (typeof monaco === 'undefined') return;
        const lispTokens = {
          tokenizer: {
            root: [
              [/;.*$/, 'comment'],
              [/"(?:[^"\\]|\\.)*"/, 'string'],
              [/`(?:[^`\\]|\\.)*`/, 'string'],
              [/#\[[^\]]*\]/, 'number'],
              [/\b\d+\.?\d*\b/, 'number'],
              [/'[\w-]+/, 'string.symbol'],
              [/\b(let\*?|letrec|define|def|func|const|if|when|while|for-i|do|cond|set!?|quote|quasiquote|unquote(-splicing)?|export|use|import|struct|match|try|catch|finally|defmacro|lambda|defun|progn|setq|setf|use-package|require|&rest)\b/, 'keyword'],
              [/[()]/, 'delimiter.parenthesis'],
              [/[+\-*/%=<>!&|]+/, 'operator'],
            ]
          }
        };
        const jsTokens = {
          tokenizer: {
            root: [
              [/\/\/.*$/, 'comment'],
              [/\/\*/, 'comment', '@comment'],
              [/"(?:[^"\\]|\\.)*"/, 'string'],
              [/'(?:[^'\\]|\\.)*'/, 'string'],
              [/\b\d+\.?\d*\b/, 'number'],
              [/\b(let|const|var|function|if|else|for|while|return|break|continue|true|false|null|undefined|require|new|typeof)\b/, 'keyword'],
              [/[{}()\[\]]/, 'delimiter.bracket'],
              [/[+\-*/%=<>!&|.,;]+/, 'operator'],
            ],
            comment: [[/[^/*]+/, 'comment'], [/\*\//, 'comment', '@pop'], [/[/*]/, 'comment']]
          }
        };
        // 语言配置：括号匹配/自动闭合/注释快捷键/缩进规则（setLanguageConfiguration）
        const lispConf = {
          comments: { lineComment: ';' },
          brackets: [['(', ')'], ['[', ']'], ['{', '}']],
          autoClosingPairs: [
            { open: '(', close: ')' }, { open: '[', close: ']' }, { open: '{', close: '}' },
            { open: '"', close: '"' }, { open: '`', close: '`' },
          ],
          surroundingPairs: [
            { open: '(', close: ')' }, { open: '[', close: ']' }, { open: '{', close: '}' },
            { open: '"', close: '"' }, { open: '`', close: '`' },
          ],
          indentationRules: {
            increaseIndentPattern: /[([][^)\]]*$/,
            decreaseIndentPattern: /^\s*[)\]]/,
          },
        };
        const jsConf = {
          comments: { lineComment: '//', blockComment: ['/*', '*/'] },
          brackets: [['(', ')'], ['[', ']'], ['{', '}']],
          autoClosingPairs: [
            { open: '(', close: ')' }, { open: '[', close: ']' }, { open: '{', close: '}' },
            { open: '"', close: '"' }, { open: "'", close: "'" }, { open: '`', close: '`' },
          ],
          surroundingPairs: [
            { open: '(', close: ')' }, { open: '[', close: ']' }, { open: '{', close: '}' },
            { open: '"', close: '"' }, { open: "'", close: "'" }, { open: '`', close: '`' },
          ],
          indentationRules: {
            increaseIndentPattern: /^.*\{[^}"']*$/,
            decreaseIndentPattern: /^\s*\}/,
          },
        };
        for (const ft of FILE_FORMATS) {
          const id = 'alb-' + ft.format;
          try {
            // 幂等：语言已注册则跳过 register；tokenizer/配置每次覆盖设置（旧版注册的语言也能补上新配置）
            const langs = typeof monaco.languages.getLanguages === 'function' ? monaco.languages.getLanguages() : [];
            if (!langs.some(l => l.id === id)) {
              monaco.languages.register({ id, extensions: ft.exts, aliases: [ft.name], mimetypes: ['text/plain'] });
            }
            monaco.languages.setMonarchTokensProvider(id, ft.dialect === 'JSLike' ? jsTokens : lispTokens);
            if (typeof monaco.languages.setLanguageConfiguration === 'function') {
              monaco.languages.setLanguageConfiguration(id, ft.dialect === 'JSLike' ? jsConf : lispConf);
            }
          } catch (e) { /* 单个语言注册失败不影响其余 */ }
        }
      } catch (e) { console.warn('[Lisp] 注册语法高亮失败:', e); }
    }

    // 读 Gandi 文件文本内容（encodeDataURI → base64 解码，兼容 UTF-8；失败时兜底 content.data.content）
    _readGandiFileText(fileName) {
      try {
        const content = runtime && typeof runtime.getGandiAssetContent === 'function' ? runtime.getGandiAssetContent(fileName) : null;
        if (!content) return null;
        try {
          const dataUri = content.encodeDataURI();
          const base64 = dataUri.split(',')[1];
          return decodeURIComponent(escape(atob(base64)));
        } catch (e) {
          if (content.data && content.data.content) return content.data.content;
          return null;
        }
      } catch (e) { return null; }
    }

    // 文件菜单：所有解释器文件（.alb/.scm/.rkt/.lisp/.cl/.aljs）
    _getAlbFileList() {
      try {
        const files = runtime && typeof runtime.getGandiAssetsFileList === 'function' ? runtime.getGandiAssetsFileList(FILE_FORMATS.map(f => f.format)) : null;
        const exts = FILE_FORMATS.reduce((acc, f) => acc.concat(f.exts), []);
        const filtered = (files || []).filter(f => f.fullName && exts.some(e => f.fullName.toLowerCase().endsWith(e)));
        if (!filtered.length) return [{ text: translate('file.noAlbFile'), value: '' }];
        return filtered.map(f => ({ text: '📄 ' + f.fullName, value: f.fullName }));
      } catch (e) { return [{ text: translate('file.noAlbFile'), value: '' }]; }
    }

    // 文件菜单：任意类型（无参枚举失败时兜底按全部已注册类型枚举）
    _getAnyFileList() {
      try {
        if (!runtime || typeof runtime.getGandiAssetsFileList !== 'function') return [{ text: translate('file.noFile'), value: '' }];
        let files = runtime.getGandiAssetsFileList();
        if (!files || !files.length) {
          const types = (runtime.gandi && runtime.gandi._supportedAssetTypes) || [];
          files = runtime.getGandiAssetsFileList(types.map(t => t.runtimeFormat));
        }
        if (!files || !files.length) return [{ text: translate('file.noFile'), value: '' }];
        return files.map(f => ({ text: '📄 ' + f.fullName, value: f.fullName }));
      } catch (e) { return [{ text: translate('file.noFile'), value: '' }]; }
    }

    // ========== 运行文件：读 Gandi 文件内容后交给 runCode（变量/线程/异步语义完全一致） ==========
    async runFile(args, util) {
      const fileName = Cast.toString(args.FILE);
      if (!fileName) { if (_errorMode === 'report') logToConsole('未选择文件', 'warn'); return; }
      const code = this._readGandiFileText(fileName);
      if (code === null) { if (_errorMode === 'report') logToConsole('文件读取失败: ' + fileName, 'warn'); return; }
      debugLog('运行文件 ' + fileName + ' 长度=' + code.length);
      return this.runCode(Object.assign({}, args, { CODE: code }), util);
    }

    // ========== 获取文件内容（任意类型，工具组） ==========
    fileContent(args) {
      const fileName = Cast.toString(args.FILE);
      if (!fileName) return '';
      const text = this._readGandiFileText(fileName);
      if (text === null) { if (_errorMode === 'report') logToConsole('文件读取失败: ' + fileName, 'warn'); return ''; }
      return text;
    }

    async runCode(args, util) {
      this._stopped = false; // 用户主动执行，清除停止标志
      this._syncHatFunctions();
      const code = Cast.toString(args.CODE);
      const vars = args.VARS;
      const threadId = Cast.toString(args.THREAD) || util.thread?.topBlock || ('__tmp_' + Math.random());
      const asyncRaw = Cast.toString(args.ASYNC);
      const isAsync = asyncRaw === 'async' || asyncRaw === '直接运行';
      const alb = this._getThread(threadId);
      this._threadRunning[threadId] = true;
      this._currentThreadId = threadId; // 供函数调用触发帽子时注入THREAD参数
      this._pendingHatThreads = [];
      this._hatCacheMode = false;
      let result;
      try {
        injectVars(alb, vars);
        result = alb.run(code); // 第一遍：函数调用触发帽子，线程纳入_pendingHatThreads
        if (isAsync) {
          // 直接运行：不等待，后台监视帽子线程结束后清除运行态
          this._watchHatThreads(threadId, this._pendingHatThreads.slice());
          if (result && result.output && result.output.length) result.output.forEach(l => logToConsole(l));
          debugLog('运行代码异步启动 thread=' + threadId);
          return;
        }
        // 等待完成：await帽子跑完→用捕获的返回值重算，直到所有函数调用命中缓存（CCW原生异步，参考lpp/wit_cat）
        let passes = 0;
        while (this._pendingHatThreads.length > 0 && passes++ < 10 && !this._stopped) {
          await this._watchHatThreads(threadId, this._pendingHatThreads.slice());
          this._hatCacheMode = true;
          this._pendingHatThreads = [];
          result = alb.run(code);
        }
      } catch (e) {
        if (_errorMode === 'report') logToConsole('运行出错: ' + e.message, 'warn');
      }
      this._hatCacheMode = false;
      // 只输出最终一遍的print（中间遍输出会在最终遍重生成，避免重复）
      if (result && result.output && result.output.length) result.output.forEach(l => logToConsole(l));
      const retVal = (this._threadResult[threadId] !== undefined) ? this._threadResult[threadId] : (result ? result.result : null);
      this._threadRunning[threadId] = false;
      debugLog('运行完成 thread=' + threadId + ' 结果=' + fmt(retVal));
    }

    // ========== 函数返回值（读最近一次调用捕获的返回值） ==========
    funcResult(args) {
      const funcName = Cast.toString(args.FUNC);
      const m = _definedFunctions[funcName];
      const v = m && m.returnValue;
      return v === undefined ? '' : this._displayReturn(v);
    }

    // ========== 线程返回值（读某线程最近一次运行的返回值） ==========
    threadResult(args) {
      const threadId = Cast.toString(args.THREAD);
      const v = this._threadResult[threadId];
      return v === undefined ? '' : this._displayReturn(v);
    }

    // ========== 线程的所有变量（排除函数，返回JSON对象） ==========
    threadVars(args) {
      const threadId = Cast.toString(args.THREAD);
      const alb = threadId ? this._getThread(threadId) : this._alb;
      const obj = {};
      for (const [name, val] of alb.env.vars) {
        if (val && val.k === 'fn') continue; // 函数用“所有函数”积木单独获取
        try { obj[name] = alb.getVar(name); } catch (e) { obj[name] = null; }
      }
      return JSON.stringify(obj);
    }

    // ========== 线程的所有函数（返回函数名JSON数组） ==========
    threadFuncs(args) {
      const threadId = Cast.toString(args.THREAD);
      const alb = threadId ? this._getThread(threadId) : this._alb;
      const names = [];
      for (const [name, val] of alb.env.vars) {
        if (val && val.k === 'fn') names.push(name);
      }
      return JSON.stringify(names);
    }

    // ========== 线程是否正在运行 ==========
    isThreadRunning(args) {
      const threadId = Cast.toString(args.THREAD);
      return !!this._threadRunning[threadId];
    }

    // ========== 创建线程（返回新线程ID） ==========
    createThread(args, util) {
      const id = 'thread_' + (++this._threadSeq);
      this._getThread(id);
      return new AlbWrapper(id, 'thread');
    }

    // ========== 表达式（async：含函数调用时等待帽子完成并返回捕获的返回值） ==========
    async evalExpr(args, util) {
      this._stopped = false; // 用户主动执行，清除停止标志
      this._syncHatFunctions();
      const expr = Cast.toString(args.EXPR);
      const vars = args.VARS;
      const threadId = Cast.toString(args.THREAD) || util.thread?.topBlock || ('__tmp_' + Math.random());
      this._currentThreadId = threadId; // 供函数调用触发帽子时注入THREAD参数
      const alb = this._getThread(threadId);
      this._pendingHatThreads = [];
      this._hatCacheMode = false;
      let result;
      try {
        injectVars(alb, vars);
        result = alb.eval(expr); // 第一遍：函数调用触发帽子
        // 等待帽子跑完→用捕获的返回值重算，直到所有函数调用命中缓存（CCW原生异步，参考lpp/wit_cat）
        let passes = 0;
        while (this._pendingHatThreads.length > 0 && passes++ < 10 && !this._stopped) {
          await this._watchHatThreads(threadId, this._pendingHatThreads.slice());
          this._hatCacheMode = true;
          this._pendingHatThreads = [];
          result = alb.eval(expr);
        }
      } catch (e) {
        if (_errorMode === 'report') logToConsole('表达式出错: ' + e.message, 'warn');
        this._hatCacheMode = false;
        return '';
      }
      this._hatCacheMode = false;
      // 只输出最终一遍的print（中间遍输出会在最终遍重生成，避免重复）
      if (alb.output && alb.output.length) alb.output.forEach(l => logToConsole(l));
      debugLog('表达式 thread=' + threadId + ' expr=' + expr + ' 结果=' + fmt(result));
      if (result === null || result === undefined) return '';
      return typeof result === 'object' ? JSON.stringify(result) : String(result);
    }

    // ========== 检查代码 ==========
    checkCode(args) {
      this._stopped = false; // 用户主动执行，清除停止标志
      this._syncHatFunctions();
      const code = Cast.toString(args.CODE);
      const mode = Cast.toString(args.MODE);

      try {
        // 语法检查：尝试解析（类JS 方言用 JS 子集解析器）
        const isJS = this._alb.dialect === 'JSLike';
        const exprs = isJS ? this._alb.parseJS(code) : this._alb.parse(code);
        debugLog('检查代码 mode=' + mode + ' 解析出' + (isJS ? exprs.body.length : exprs.length) + '个表达式 已知函数=' + fmt(Object.keys(_definedFunctions)));

        if (mode === 'runtime' || mode === '实际运行') {
          // 实际运行检查：创建临时解释器，复制当前环境后运行
          const tempAlb = createInterpreter();
          tempAlb.setDialect(this._alb.dialect || 'Normal'); // 检查时也启用当前方言语法
          for (const [key, val] of this._alb.env.vars) {
            try { tempAlb.env.setLocal(key, val); } catch(e) {}
          }
          const r = isJS ? tempAlb.run(code) : tempAlb.runExprs(exprs);
          debugLog('实际运行检查完成 结果=' + fmt(r.result));
        }

        return false; // 没有问题
      } catch (e) {
        logToConsole('代码检查发现问题: ' + (e.message || e));
        return true; // 有问题
      }
    }

    // ========== 设置报错模式 ==========
    setErrorMode(args) {
      const m = Cast.toString(args.MODE);
      _errorMode = (m === 'silent' || m === '不报错') ? 'silent' : 'report';
    }

    // ========== 设置循环限制 ==========
    setLoopLimit(args) {
      const times = Cast.toNumber(args.TIMES);
      ALBInternal.setLoopLimit(times);
    }
  }

  window.tempExt = {
    Extension: LispInterpreter,
    info: {
      name: "extensionName",
      description: "description",
      extensionId: EXTENSION_ID,
      iconURL: EXTENSION_PICTURE,
      insetIconURL: EXTENSION_ICON,
      featured: true,
      disabled: false,
      collaboratorList: [
        {
          collaborator: "༺ཌༀཉི 李 Tom ༃ༀད༻ @ CCW",
          collaboratorURL: "https://www.ccw.site/student/63c28c9d058b205e558837ca",
        },
      ]
    },
    l10n: {
      "zh-cn": {
        "extensionName": "LISP 解释器",
        "description": "高效的模组开发，支持对象、函数和模块，甚至更多解释器"
      },
      en: {
        "extensionName": "LISP Interpreter",
        "description": "Efficient modding, support for objects, functions, and modules, even more interpreters"
      }
    }
  };
})(Scratch);
