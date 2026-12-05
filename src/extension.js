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
  constructor(parent) { this.vars = new Map(); this.consts = new Set(); this.macros = new Map(); this.exports = new Set(); this.parent = parent || null; }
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
function evalExpr(expr, env) {
  if (!expr || expr.k === 'nil') return NIL;
  if (expr.k === 'num') return expr;
  if (expr.k === 'str') { if (expr.sym) return env.has(expr.s) ? env.get(expr.s) : expr; return expr; }
  if (expr.k !== 'list' || expr.list.length === 0) return expr;
  const items = expr.list;
  const head = (items[0].k === 'str') ? items[0].s : '';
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
  if (head === 'use') { throw new ALBError('ModuleError', 'use not available in web interpreter'); }
  if (head === 'quote') return items.length > 1 ? items[1] : NIL;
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
  reg('+', (a) => { if (a.length >= 2 && (a[0].k === 'str' || a[1].k === 'str')) return vStr(valStr(a[0]) + valStr(a[1])); let r = 0; for (const v of a) r += v.n || 0; return vNum(r); });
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
  reg('range', (a) => { const start = a.length > 1 ? a[0].n : 0; const end = a.length > 1 ? a[1].n : a[0].n; const step = a.length > 2 ? a[2].n : 1; const r = []; for (let i = start; step > 0 ? i < end : i > end; i += step) r.push(vNum(i)); return vList(r); });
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
  reg('concat', (a) => { const r = []; for (const v of a) if (v.k === 'list') r.push(...v.list); return vList(r); });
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
  reg('str-repeat', (a) => vStr(valStr(a[0]).repeat(Math.max(0, a.length > 1 ? a[1].n : 0))));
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
class ALBInterpreter {
  constructor() { this.env = new Env(); this.output = []; this.modules = new Map(); registerBuiltins(this.env); this._installPrintCapture(); }
  _installPrintCapture() { const self = this; this.env.setLocal('print', vFn(makeFunc({ name: 'print', isNative: true, native: (a) => { self.output.push(a.map(valStr).join(' ')); return NIL; } }))); this.env.setLocal('prints', vFn(makeFunc({ name: 'prints', isNative: true, native: (a) => { const s = a.map(valStr).join(' '); if (self.output.length) self.output[self.output.length - 1] += s; else self.output.push(s); return NIL; } }))); }
  setVar(name, value) { this.env.setLocal(name, this._toAlb(value)); return this; }
  setConst(name, value) { const val = this._toAlb(value); if (this.env.has(name)) this.env.unsetConst(name); this.env.setLocal(name, val); this.env.consts.add(name); return this; }
  setFunc(name, fn) { if (typeof fn !== 'function') throw new TypeError('setFunc expects a function'); const native = (args) => { const jsArgs = args.map(albToJs); const result = fn(...jsArgs); return this._toAlb(result); }; this.env.setLocal(name, vFn(makeFunc({ name, native, isNative: true }))); return this; }
  getVar(name) { try { return albToJs(this.env.get(name)); } catch { return undefined; } }
  has(name) { return this.env.has(name); }
  deleteVar(name) { this.env.vars.delete(name); this.env.consts.delete(name); return this; }
  parse(src) { return new Parser(src).parseAll(); }
  eval(src) { this.output = []; const exprs = new Parser(src).parseAll(); let result = NIL; for (const expr of exprs) result = evalExpr(expr, this.env); return albToJs(result); }
  run(src) { this.output = []; const exprs = new Parser(src).parseAll(); let result = NIL; for (const expr of exprs) result = evalExpr(expr, this.env); return { result: albToJs(result), output: this.output.slice() }; }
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
  const EXTENSION_ICON = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFYAAABWCAYAAABVVmH3AAAFsklEQVR4AeydTchtUxjH95+IRCFlcO9EIUo+uuWbUpSPUooyQJQUAyUfAxET+cwEUUIGFEOEUigfA6SQjzChcNUd3Nm9k/ve//90z2mfc9Zae6+9n7X22u/Zev5nr7M+nvWs33rsu9+3e/c6rOr33xEcfgF1C/U49eLI9TTjv4e6jjqL6mxdwV7IGV+m9lJfU29Sj1J3j1wPMP4XqPeoH6i/KcE+j9coiwV7Mb1/Tn1F3UUdTW1n28HFCfZ3vH5GXUS1srZgD6e3Z6gvqMuoTbTLuegvqaeoRmsD9hx6+ZG6n5qsqh4kBN0mzuDVa01gr+FI/a8fdMI+m2b6g+1jLnoX5bQQ2Ns54gPqOGqydQI7WSW4l/K6Zj6w17Lna1QRtrW1Va2qiMCq6gTG8QZ1PLVkLrB6tHh7qdf0JUTgFDa+Qi3ZKlg98L/FHsdSRZgy1RWIr97VN0PdjZzjIWphq2CfZMvp1GTxBB7hkMUtoQ5WN+H72FiMNWVlU7v1Qhr8HcN2/TDBS1XVwT4xq5k++hDQM+7JcjAHewm/SLyUYW2zsW2/TKvST6i63y4y9tZME2/CNPrN2AzsUVztbVQxVlgWxnK5igNO1K3gXBaOpEZrBW7ELoE9dSxEAYwl1J3Fge2afV3HJdqpHQKrn3cT+bdzC4wmW7XokwRWhSLUJusAP+A243MttCiwuRadY55iwIayDVjOUmD5ex1UyE+9X+pyMWBTL9TnP1V9EWBDWQa4sxNw16cCFeu3CLCxQTf1D21U01ir9qLBAuGsBMLtVpC6+BkcbKrsSuW3LeTBwfoCBcrNRl/M9fpBwVpkFeDfAAv/dVgx5UHBxgQ6tr6DgQ1lE+DPQhdgIK6/y4d13WBgrRfi8xfaQN8Yi/pBwIYWC3TLPqDbOAuILh+DgHUFkrIutJGp5i0KLGCTdalgxfjNDjZl9gD+jUk5rwt4drCuIFQH+KGofWzKCjZH1gBlbFBWsKGsE3QLNc0RardsywZW0CwDD/kChs/abGBDIHK25drgjQObaxOzgM2VJXVogP92kCOeLGDrC66XAVSArer+hywnB5sjO3wAAfiaZv8Kx9to0JAcrEGMo3SRFGwoWwF/NrlIdq0D8syzGl9SsKuTlfY9tPF9Y00GNhQ0kDeLgLzzaVOSgZXzMSiUAH3izw4WyJ89fQB1HZsEbKos6LpIjQP8G5oi3iRgtRCXAP/iXP3HXGcONsXuWwEG8m2sOVgrCLn9WCeEKdhQcEC+bAltCpAnDlOwoQWNoS2UGLHxm4ENBQXkyZLYxafsbwa2S5BDjQH8Gx1KkJh4k4MF/IuICXRsfU3AWu1yTniAf8Mt1mMC1gcE8AfvG7Nd6nuDtdjdoWAC6Ta+N9ihoKSet2/C9AIbmhxIlw2WUIE0cfYCa7nAEn2FEqcpXoHd09TJ1R6aFEiTBa44Cq3bJ7B/WQcn6EMqdj2APxG0jlh/7P+fwOo91CxPZkhgt8CaZ6xhgNlcAf6s7RDEDOwvHPgzZWKTkxmBb5WxKr2jj00XYJK1evX2njnYd2OhAjD/C22Ajc/YtRj3/0j+5mB1K/hQFZsuYH1zI5m8r/5zsCo/rI9JvQi8ztE/UbOXRuoqfc8PvfGYl8k6ElgcPlHPWPlS1uowCZUnxRF4nt1/o2a2CvYAa2+i/qEma09A5yEsvYZ7Faxc/coPvbV3P6+TNRP4k13W3r/rAst+lU4/up6Ff6nJ/AQE9WY276aWzAdWnZTe57PwCTXZOgE9r+oYqm/Wm6qlpwJXu35BcyUbdFgYL5MdIvAcr1dT/1NOC2XsYgALOpVCb0bWcxq/bqy9ypWfRjUewdUWLH1Vf/DjDups6jFKz728bHv7lCtUYp3J653U71SjxYCdO9MhYTp4Uof9aLIb2HAv9Sz10silNej0DR1foLfD64iTK7gm3Qr1W0AW29lBAAAA//+dA3A8AAAABklEQVQDAI7T7tByBS25AAAAAElFTkSuQmCC";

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
    'block.setInterpreter': '设置解释器为 [TYPE]',
    'block.getInterpreterId': '获取当前解释器ID',
    'label.tools': '工具',
    'block.makeList': '创建列表',
    'block.makeMap': '创建字典',
    'menu.checkMode.syntax': '语法',
    'menu.checkMode.runtime': '实际运行',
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
    'block.setInterpreter': 'set interpreter to [TYPE]',
    'block.getInterpreterId': 'current interpreter ID',
    'label.tools': 'Tools',
    'block.makeList': 'create list',
    'block.makeMap': 'create map',
    'menu.checkMode.syntax': 'syntax',
    'menu.checkMode.runtime': 'runtime',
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
  let _debugMode = 0; // 调试日志开关（排查完可改 false）

  // 支持的方言菜单项（现成内核只有 ALB，各方言暂共用同一内核，ID 记录选择）
  const INTERPRETER_TYPES = ['Normal', 'Scheme', 'Racket', 'CommonLisp', 'Clojure'];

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
    constructor(albVal) {
      let display = '';
      try {
        display = JSON.stringify(_albDisplayJs(albVal));
      } catch (e) { /* 序列化失败保持空串 */ }
      super(display);
      this.value = albVal;
    }
    static unwrap(v) { return v instanceof AlbWrapper ? v.value : v; }
    // 点击积木时的 HTML 预览：列表/字典/向量深色行样式（ALB 值与普通 JS 值均可）
    getHTML() {
      const root = document.createElement('div');
      root.style.cssText = 'min-width:180px;max-width:360px;font-family:system-ui,-apple-system,sans-serif;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);box-shadow:0 4px 16px rgba(0,0,0,0.3)';
      const v = this.value;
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
      if (!funcName || this._alb.has(funcName)) return;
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
            text: translate('block.createThread'),
          },
          {
            opcode: 'isThreadRunning',
            blockType: BlockType.BOOLEAN,
            text: translate('block.isThreadRunning'),
            arguments: {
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
            text: translate('block.threadResult'),
            arguments: {
            }
          },
          // 线程的所有变量
          {
            opcode: 'threadVars',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.threadVars'),
            arguments: {
            }
          },
          // 线程的所有函数
          {
            opcode: 'threadFuncs',
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: translate('block.threadFuncs'),
            arguments: {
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
          // 解释器：方言选择（菜单不可放入积木）+ 当前 ID 查询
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
            disableMonitor: true,
            text: translate('block.getInterpreterId'),
            arguments: {}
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
        ],
        menus: {
          interpreterTypes: {
            acceptReporters: false, // 菜单不允许放入积木
            items: INTERPRETER_TYPES.slice(),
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
      if (!_definedFunctions[funcName]) _definedFunctions[funcName] = {};
      _definedFunctions[funcName].paramNames = paramNames;
      _definedFunctions[funcName].code = code; // 有code→_callFunc同步执行ALB代码
      _definedFunctions[funcName].hasReturn = true;
      this._setFuncEverywhere(funcName, (...callArgs) => this._callFunc(funcName, callArgs));
      debugLog('已注册ALB函数 ' + funcName + '（调用时同步执行代码）');
    }

    // ========== 设置函数参数不计算（类似宏）：调用时实参不求值，以代码文本传入函数体 ==========
    setFuncLazy(args) {
      const funcName = Cast.toString(args.FUNC);
      if (!_definedFunctions[funcName]) {
        if (_errorMode === 'report') logToConsole('函数未注册: ' + funcName, 'warn');
        return;
      }
      const on = Cast.toString(args.ENABLE) !== 'no';
      _definedFunctions[funcName].lazyArgs = on;
      // 同步到主解释器与所有线程里已注册的 vFn；之后再注册时 _setFuncEverywhere 会读此标记
      this._markLazy(this._alb, funcName, on);
      for (const tid in this._threads) this._markLazy(this._threads[tid], funcName, on);
      debugLog('已设置 ' + funcName + ' 参数不计算=' + on);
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

    // ========== 解释器：方言选择（同步到主解释器实例与 Lisp 环境，各方言暂共用现成 ALB 内核） ==========
    setInterpreter(args) {
      const id = Cast.toString(args.TYPE);
      if (!INTERPRETER_TYPES.includes(id)) {
        if (_errorMode === 'report') logToConsole('未知解释器类型: ' + id, 'warn');
        return;
      }
      this._interpreterId = id;
      this._alb.interpreterId = id;
      this._alb.env.setLocal('*interpreter*', ALBInternal.vStr(id));
    }

    getInterpreterId() {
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
      return id;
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
        // 语法检查：尝试解析
        const exprs = this._alb.parse(code);
        debugLog('检查代码 mode=' + mode + ' 解析出' + exprs.length + '个表达式 已知函数=' + fmt(Object.keys(_definedFunctions)));

        if (mode === 'runtime' || mode === '实际运行') {
          // 实际运行检查：创建临时解释器，复制当前环境后运行
          const tempAlb = createInterpreter();
          for (const [key, val] of this._alb.env.vars) {
            try { tempAlb.env.setLocal(key, val); } catch(e) {}
          }
          const r = tempAlb.runExprs(exprs);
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
        "description": "高效的模组开发，支持对象、函数和模块"
      },
      en: {
        "extensionName": "LISP Interpreter",
        "description": "Efficient modding, support for objects, functions, and modules"
      }
    }
  };
})(Scratch);
